import { Customer } from '../models/Customer.js';
import { Prediction } from '../models/Prediction.js';
import { success, fail } from '../utils/responseHelpers.js';

export async function getStats(req, res) {
  try {
    const totalCustomers = await Customer.countDocuments();
    
    // Get predictions with high priority
    const highPriorityLeads = await Prediction.countDocuments({ priority: 'high' });
    
    // Calculate conversion rate (customers with predictions where probability > 0.5)
    const totalPredictions = await Prediction.countDocuments();
    const convertedPredictions = await Prediction.countDocuments({ probability: { $gt: 0.5 } });
    const conversionRate = totalPredictions > 0 ? Math.round((convertedPredictions / totalPredictions) * 100) : 0;
    
    // Calculate average probability
    const avgProbabilityResult = await Prediction.aggregate([
      {
        $group: {
          _id: null,
          avgProbability: { $avg: '$probability' }
        }
      }
    ]);
    const avgProbability = avgProbabilityResult.length > 0 
      ? Math.round(avgProbabilityResult[0].avgProbability * 100) 
      : 0;

    // Calculate trends (simple month-over-month)
    const lastMonth = new Date();
    lastMonth.setMonth(lastMonth.getMonth() - 1);
    
    const currentMonthCustomers = await Customer.countDocuments({
      createdAt: { $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) }
    });
    
    const lastMonthCustomers = await Customer.countDocuments({
      createdAt: { 
        $gte: new Date(lastMonth.getFullYear(), lastMonth.getMonth(), 1),
        $lt: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
      }
    });
    
    const customerGrowth = lastMonthCustomers > 0 
      ? Math.round(((currentMonthCustomers - lastMonthCustomers) / lastMonthCustomers) * 100) 
      : 0;

    const currentMonthHighPriority = await Prediction.countDocuments({
      priority: 'high',
      createdAt: { $gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1) }
    });
    
    const lastMonthHighPriority = await Prediction.countDocuments({
      priority: 'high',
      createdAt: { 
        $gte: new Date(lastMonth.getFullYear(), lastMonth.getMonth(), 1),
        $lt: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
      }
    });
    
    const priorityGrowth = lastMonthHighPriority > 0 
      ? Math.round(((currentMonthHighPriority - lastMonthHighPriority) / lastMonthHighPriority) * 100) 
      : 0;

    // Get recent predictions
    const recentPredictions = await Prediction.find()
      .populate('customer', 'name email')
      .sort({ createdAt: -1 })
      .limit(20)
      .select('probability priority customer createdAt rawPayload')
      .lean();

    const recentPredictionsFormatted = recentPredictions.map(pred => {
      // Try to get customer name from multiple sources
      let customerName = null;
      
      if (pred.customer?.name) {
        customerName = pred.customer.name;
      } else if (pred.customer?.email) {
        customerName = pred.customer.email;
      } else if (pred.rawPayload?.name) {
        customerName = pred.rawPayload.name;
      } else if (pred.rawPayload?.email) {
        customerName = pred.rawPayload.email;
      }
      
      return {
        _id: pred._id,
        customerName: customerName || `Customer #${pred._id.toString().slice(-6)}`,
        customer: pred.customer,
        probability: pred.probability,
        priority: pred.priority,
        createdAt: pred.createdAt
      };
    });

    // Calculate policy type distribution from customers
    const policyDistribution = await Customer.aggregate([
      {
        $group: {
          _id: '$policyType',
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          name: { $ifNull: ['$_id', 'Not Specified'] },
          value: '$count'
        }
      },
      {
        $sort: { value: -1 }
      }
    ]);

    // Get conversion trends for last 6 months
    const trends = [];
    const now = new Date();
    
    for (let i = 5; i >= 0; i--) {
      const monthStart = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);
      
      const monthPredictions = await Prediction.countDocuments({
        createdAt: { $gte: monthStart, $lte: monthEnd }
      });
      
      const monthConverted = await Prediction.countDocuments({
        probability: { $gt: 0.5 },
        createdAt: { $gte: monthStart, $lte: monthEnd }
      });
      
      const conversionRate = monthPredictions > 0 ? Math.round((monthConverted / monthPredictions) * 100) : 0;
      
      trends.push({
        label: monthStart.toLocaleDateString('en-US', { month: 'short' }),
        value: conversionRate
      });
    }

    return success(res, {
      totalCustomers,
      highPriorityLeads,
      conversionRate,
      avgProbability,
      customerGrowth,
      priorityGrowth,
      conversionTrend: 0,
      probabilityTrend: 0,
      recentPredictions: recentPredictionsFormatted,
      policyDistribution: policyDistribution,
      trends: trends
    });
  } catch (error) {
    console.error('Get stats error:', error);
    return fail(res, error.message || 'Failed to get stats', 500);
  }
}

export async function getTrends(req, res) {
  try {
    // Get trends for last 6 months
    const trends = [];
    const now = new Date();
    
    for (let i = 5; i >= 0; i--) {
      const monthStart = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);
      
      const monthCustomers = await Customer.countDocuments({
        createdAt: { $gte: monthStart, $lte: monthEnd }
      });
      
      const monthPredictions = await Prediction.countDocuments({
        createdAt: { $gte: monthStart, $lte: monthEnd }
      });
      
      const monthConverted = await Prediction.countDocuments({
        probability: { $gt: 0.5 },
        createdAt: { $gte: monthStart, $lte: monthEnd }
      });
      
      trends.push({
        month: monthStart.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        customers: monthCustomers,
        predictions: monthPredictions,
        conversions: monthConverted,
        conversionRate: monthPredictions > 0 ? Math.round((monthConverted / monthPredictions) * 100) : 0
      });
    }

    return success(res, { trends });
  } catch (error) {
    console.error('Get trends error:', error);
    return fail(res, error.message || 'Failed to get trends', 500);
  }
}

export async function getTopCustomers(req, res) {
  try {
    // Get top customers by probability
    const topPredictions = await Prediction.find()
      .populate('customer', 'name email phone policyType')
      .sort({ probability: -1 })
      .limit(10)
      .select('probability priority customer createdAt')
      .lean();

    const topCustomers = topPredictions.map(pred => ({
      _id: pred.customer?._id || null,
      name: pred.customer?.name || 'Unknown',
      email: pred.customer?.email || '',
      phone: pred.customer?.phone || '',
      policyType: pred.customer?.policyType || '',
      probability: pred.probability,
      priority: pred.priority,
      predictionDate: pred.createdAt
    }));

    return success(res, { customers: topCustomers });
  } catch (error) {
    console.error('Get top customers error:', error);
    return fail(res, error.message || 'Failed to get top customers', 500);
  }
}
