'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Building,
  Users,
  BarChart3,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Download,
  Share2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';

interface PropertyCard {
  id: string;
  name: string;
  address: string;
  type: 'residential' | 'commercial' | 'mixed';
  occupancy: number;
  monthlyRevenue: number;
  monthlyExpenses: number;
  roi: number;
  status: 'performing' | 'underperforming' | 'vacant';
  image: string;
}

interface FinancialMetric {
  label: string;
  value: string;
  change: number;
  trend: 'up' | 'down';
  format: 'currency' | 'percentage' | 'number';
}

export function InvestmentDashboard({ className }: { className?: string }) {
  const [selectedTimeframe, setSelectedTimeframe] = useState<'1M' | '3M' | '6M' | '1Y'>('3M');
  const [selectedProperty, setSelectedProperty] = useState<string | null>(null);

  const properties: PropertyCard[] = [
    {
      id: '1',
      name: 'Sunset Apartments',
      address: '123 Main St, Downtown',
      type: 'residential',
      occupancy: 95,
      monthlyRevenue: 45000,
      monthlyExpenses: 18000,
      roi: 12.5,
      status: 'performing',
      image: '/api/placeholder/300/200'
    },
    {
      id: '2',
      name: 'Business Plaza',
      address: '456 Oak Ave, Midtown',
      type: 'commercial',
      occupancy: 88,
      monthlyRevenue: 75000,
      monthlyExpenses: 25000,
      roi: 15.2,
      status: 'performing',
      image: '/api/placeholder/300/200'
    },
    {
      id: '3',
      name: 'Riverside Complex',
      address: '789 River Rd, Suburbs',
      type: 'mixed',
      occupancy: 72,
      monthlyRevenue: 38000,
      monthlyExpenses: 22000,
      roi: 8.9,
      status: 'underperforming',
      image: '/api/placeholder/300/200'
    }
  ];

  const financialMetrics: FinancialMetric[] = [
    {
      label: 'Total Portfolio Value',
      value: '$2,450,000',
      change: 8.5,
      trend: 'up',
      format: 'currency'
    },
    {
      label: 'Monthly Cash Flow',
      value: '$158,000',
      change: 12.3,
      trend: 'up',
      format: 'currency'
    },
    {
      label: 'Average ROI',
      value: '12.2%',
      change: -1.8,
      trend: 'down',
      format: 'percentage'
    },
    {
      label: 'Occupancy Rate',
      value: '85%',
      change: 2.1,
      trend: 'up',
      format: 'percentage'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'performing': return 'bg-green-100 text-green-800 border-green-200';
      case 'underperforming': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'vacant': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPropertyTypeIcon = (type: string) => {
    switch (type) {
      case 'residential': return <Users className="h-4 w-4" />;
      case 'commercial': return <Building className="h-4 w-4" />;
      case 'mixed': return <BarChart3 className="h-4 w-4" />;
      default: return <Building className="h-4 w-4" />;
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header with Timeframe Selector */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
        <div>
          <h1 className="text-3xl font-bold font-display text-foreground">
            Investment Portfolio
          </h1>
          <p className="text-muted-foreground">
            Track your property investments and financial performance
          </p>
        </div>
        <div className="flex space-x-2">
          {(['1M', '3M', '6M', '1Y'] as const).map((timeframe) => (
            <Button
              key={timeframe}
              variant={selectedTimeframe === timeframe ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedTimeframe(timeframe)}
              className="min-w-[60px]"
            >
              {timeframe}
            </Button>
          ))}
        </div>
      </div>

      {/* Financial Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <AnimatePresence>
          {financialMetrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {metric.label}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-bold text-foreground">
                      {metric.value}
                    </div>
                    <div className={`flex items-center space-x-1 ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'
                      }`}>
                      {metric.trend === 'up' ? (
                        <ArrowUpRight className="h-4 w-4" />
                      ) : (
                        <ArrowDownRight className="h-4 w-4" />
                      )}
                      <span className="text-sm font-medium">
                        {metric.change > 0 ? '+' : ''}{metric.change}%
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Portfolio Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Property Cards */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building className="h-5 w-5" />
                Portfolio Properties
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {properties.map((property, index) => (
                  <motion.div
                    key={property.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-4 rounded-lg border-2 transition-all duration-300 cursor-pointer hover:shadow-md ${selectedProperty === property.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/30'
                      }`}
                    onClick={() => setSelectedProperty(property.id)}
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-20 h-20 rounded-lg bg-muted flex items-center justify-center">
                        {getPropertyTypeIcon(property.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-foreground">
                              {property.name}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {property.address}
                            </p>
                          </div>
                          <Badge
                            variant="secondary"
                            className={getStatusColor(property.status)}
                          >
                            {property.status}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mt-3">
                          <div>
                            <p className="text-xs text-muted-foreground">Monthly Revenue</p>
                            <p className="font-medium text-foreground">
                              {formatCurrency(property.monthlyRevenue)}
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground">ROI</p>
                            <p className="font-medium text-foreground">
                              {property.roi}%
                            </p>
                          </div>
                        </div>

                        <div className="mt-3">
                          <div className="flex items-center justify-between text-sm mb-1">
                            <span className="text-muted-foreground">Occupancy</span>
                            <span className="font-medium">{property.occupancy}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${property.occupancy}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Market Insights */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Market Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-3 rounded-lg bg-green-50 border border-green-200">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium text-green-800">
                      Market is up 5.2% this quarter
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-blue-50 border border-blue-200">
                  <div className="flex items-center space-x-2">
                    <BarChart3 className="h-4 w-4 text-blue-600" />
                    <span className="text-sm font-medium text-blue-800">
                      Rental demand increased 12%
                    </span>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-purple-50 border border-purple-200">
                  <div className="flex items-center space-x-2">
                    <PieChart className="h-4 w-4 text-purple-600" />
                    <span className="text-sm font-medium text-purple-800">
                      Your portfolio outperforms market by 3.1%
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button className="w-full justify-start" variant="outline">
                  <Eye className="h-4 w-4 mr-2" />
                  View Detailed Reports
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export Portfolio Data
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share with Investors
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
