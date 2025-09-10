'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  CreditCard,
  Wrench,
  FileText,
  MessageSquare,
  Bell,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Star,
  Clock,
  CheckCircle,
  AlertCircle,
  Info
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

interface ServiceRequest {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdAt: Date;
  estimatedCompletion?: Date;
  category: 'plumbing' | 'electrical' | 'hvac' | 'general' | 'emergency';
}

interface CommunityAnnouncement {
  id: string;
  title: string;
  content: string;
  type: 'info' | 'event' | 'maintenance' | 'emergency';
  postedAt: Date;
  author: string;
  isPinned: boolean;
}

interface PaymentInfo {
  amount: number;
  dueDate: Date;
  status: 'paid' | 'pending' | 'overdue';
  method: 'credit-card' | 'bank-transfer' | 'check';
}

export function ResidentDashboard({ className }: { className?: string }) {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'services' | 'community' | 'payments'>('overview');

  const serviceRequests: ServiceRequest[] = [
    {
      id: '1',
      title: 'Kitchen Sink Clogged',
      description: 'Water is backing up in the kitchen sink',
      status: 'in-progress',
      priority: 'medium',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      estimatedCompletion: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
      category: 'plumbing'
    },
    {
      id: '2',
      title: 'AC Not Cooling',
      description: 'Air conditioning unit not providing cool air',
      status: 'pending',
      priority: 'high',
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      category: 'hvac'
    },
    {
      id: '3',
      title: 'Light Bulb Replacement',
      description: 'Need new light bulbs in living room',
      status: 'completed',
      priority: 'low',
      createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      category: 'general'
    }
  ];

  const announcements: CommunityAnnouncement[] = [
    {
      id: '1',
      title: 'Pool Maintenance Tomorrow',
      content: 'The pool will be closed for maintenance from 9 AM to 2 PM tomorrow.',
      type: 'maintenance',
      postedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      author: 'Property Manager',
      isPinned: true
    },
    {
      id: '2',
      title: 'Community BBQ This Weekend',
      content: 'Join us for our monthly community BBQ this Saturday at 4 PM!',
      type: 'event',
      postedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
      author: 'Community Events',
      isPinned: false
    },
    {
      id: '3',
      title: 'New Package Delivery System',
      content: 'We\'ve installed a new secure package delivery system in the lobby.',
      type: 'info',
      postedAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
      author: 'Property Manager',
      isPinned: false
    }
  ];

  const paymentInfo: PaymentInfo = {
    amount: 1250,
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    status: 'pending',
    method: 'credit-card'
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'in-progress': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'cancelled': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'plumbing': return <Wrench className="h-4 w-4" />;
      case 'electrical': return <Wrench className="h-4 w-4" />;
      case 'hvac': return <Wrench className="h-4 w-4" />;
      case 'emergency': return <AlertCircle className="h-4 w-4" />;
      default: return <Wrench className="h-4 w-4" />;
    }
  };

  const getAnnouncementIcon = (type: string) => {
    switch (type) {
      case 'event': return <Calendar className="h-4 w-4" />;
      case 'maintenance': return <Wrench className="h-4 w-4" />;
      case 'emergency': return <AlertCircle className="h-4 w-4" />;
      case 'info': return <Info className="h-4 w-4" />;
      default: return <Info className="h-4 w-4" />;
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

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    }).format(date);
  };

  const daysUntilDue = Math.ceil((paymentInfo.dueDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-6 text-white">
        <div className="flex items-center space-x-4">
          <Avatar className="h-16 w-16 border-4 border-white/20">
            <AvatarImage src="/api/placeholder/64/64" />
            <AvatarFallback className="text-lg font-semibold">JD</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold font-display">
              Welcome back, John!
            </h1>
            <p className="text-primary-100">
              Your home at Sunset Apartments - Unit 2A
            </p>
            <div className="flex items-center space-x-2 mt-2">
              <MapPin className="h-4 w-4" />
              <span className="text-sm text-primary-100">123 Main St, Downtown</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-green-100">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Rent Status</p>
                <p className="text-lg font-semibold text-foreground">
                  {paymentInfo.status === 'paid' ? 'Paid' : `${daysUntilDue} days left`}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-blue-100">
                <Wrench className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Requests</p>
                <p className="text-lg font-semibold text-foreground">
                  {serviceRequests.filter(r => r.status !== 'completed').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-all duration-300">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-purple-100">
                <Bell className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">New Updates</p>
                <p className="text-lg font-semibold text-foreground">
                  {announcements.filter(a => a.postedAt > new Date(Date.now() - 24 * 60 * 60 * 1000)).length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-1 bg-muted p-1 rounded-lg">
        {(['overview', 'services', 'community', 'payments'] as const).map((tab) => (
          <Button
            key={tab}
            variant={selectedTab === tab ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setSelectedTab(tab)}
            className="flex-1 capitalize"
          >
            {tab === 'overview' && <Home className="h-4 w-4 mr-2" />}
            {tab === 'services' && <Wrench className="h-4 w-4 mr-2" />}
            {tab === 'community' && <MessageSquare className="h-4 w-4 mr-2" />}
            {tab === 'payments' && <CreditCard className="h-4 w-4 mr-2" />}
            {tab}
          </Button>
        ))}
      </div>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {selectedTab === 'overview' && (
          <motion.div
            key="overview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Payment Status */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Rent Payment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-foreground">
                      {formatCurrency(paymentInfo.amount)}
                    </span>
                    <Badge
                      variant="secondary"
                      className={paymentInfo.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
                    >
                      {paymentInfo.status === 'paid' ? 'Paid' : 'Due Soon'}
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Due Date</span>
                      <span className="font-medium">
                        {paymentInfo.dueDate.toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">Days Remaining</span>
                      <span className="font-medium">{daysUntilDue}</span>
                    </div>
                  </div>

                  {paymentInfo.status !== 'paid' && (
                    <Button className="w-full">
                      Pay Rent Now
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Recent Service Requests */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wrench className="h-5 w-5" />
                  Recent Service Requests
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {serviceRequests.slice(0, 2).map((request) => (
                    <div key={request.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="p-2 rounded-lg bg-muted">
                        {getCategoryIcon(request.category)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground">{request.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {formatDate(request.createdAt)}
                        </p>
                      </div>
                      <Badge variant="secondary" className={getStatusColor(request.status)}>
                        {request.status}
                      </Badge>
                    </div>
                  ))}
                  <Button variant="outline" className="w-full">
                    View All Requests
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {selectedTab === 'services' && (
          <motion.div
            key="services"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Service Requests</h2>
              <Button>
                <Wrench className="h-4 w-4 mr-2" />
                New Request
              </Button>
            </div>

            <div className="space-y-4">
              {serviceRequests.map((request, index) => (
                <motion.div
                  key={request.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="hover:shadow-md transition-all duration-300">
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 rounded-lg bg-muted">
                          {getCategoryIcon(request.category)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold text-foreground">
                                {request.title}
                              </h3>
                              <p className="text-sm text-muted-foreground mt-1">
                                {request.description}
                              </p>
                            </div>
                            <div className="flex flex-col items-end space-y-2">
                              <Badge variant="secondary" className={getStatusColor(request.status)}>
                                {request.status}
                              </Badge>
                              <Badge variant="secondary" className={getPriorityColor(request.priority)}>
                                {request.priority}
                              </Badge>
                            </div>
                          </div>

                          <div className="flex items-center justify-between mt-3 text-sm text-muted-foreground">
                            <span>Submitted {formatDate(request.createdAt)}</span>
                            {request.estimatedCompletion && (
                              <span>Estimated completion: {formatDate(request.estimatedCompletion)}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {selectedTab === 'community' && (
          <motion.div
            key="community"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              {announcements.map((announcement, index) => (
                <motion.div
                  key={announcement.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`hover:shadow-md transition-all duration-300 ${announcement.isPinned ? 'border-l-4 border-l-primary' : ''
                    }`}>
                    <CardContent className="p-4">
                      <div className="flex items-start space-x-3">
                        <div className="p-2 rounded-lg bg-muted">
                          {getAnnouncementIcon(announcement.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold text-foreground flex items-center gap-2">
                                {announcement.title}
                                {announcement.isPinned && (
                                  <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                                    Pinned
                                  </Badge>
                                )}
                              </h3>
                              <p className="text-sm text-muted-foreground mt-1">
                                {announcement.content}
                              </p>
                            </div>
                            <Badge variant="secondary" className="text-xs">
                              {announcement.type}
                            </Badge>
                          </div>

                          <div className="flex items-center justify-between mt-3 text-sm text-muted-foreground">
                            <span>Posted by {announcement.author}</span>
                            <span>{formatDate(announcement.postedAt)}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {selectedTab === 'payments' && (
          <motion.div
            key="payments"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Payment Center
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Current Balance */}
                <div className="text-center p-6 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground mb-2">Current Balance</p>
                  <p className="text-3xl font-bold text-foreground">
                    {formatCurrency(paymentInfo.amount)}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Due {paymentInfo.dueDate.toLocaleDateString()}
                  </p>
                </div>

                {/* Payment Methods */}
                <div>
                  <h3 className="font-medium mb-3">Payment Methods</h3>
                  <div className="space-y-3">
                    <Button variant="outline" className="w-full justify-start">
                      <CreditCard className="h-4 w-4 mr-2" />
                      Credit/Debit Card
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <Mail className="h-4 w-4 mr-2" />
                      Bank Transfer
                    </Button>
                    <Button variant="outline" className="w-full justify-start">
                      <FileText className="h-4 w-4 mr-2" />
                      Check
                    </Button>
                  </div>
                </div>

                {/* Payment History */}
                <div>
                  <h3 className="font-medium mb-3">Recent Payments</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between p-2 rounded bg-muted/50">
                      <span>March 2024</span>
                      <span className="text-green-600 font-medium">$1,250.00</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-muted/50">
                      <span>February 2024</span>
                      <span className="text-green-600 font-medium">$1,250.00</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-muted/50">
                      <span>January 2024</span>
                      <span className="text-green-600 font-medium">$1,250.00</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Emergency Contacts */}
      <Card className="border-l-4 border-l-red-500">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-600">
            <Phone className="h-5 w-5" />
            Emergency Contacts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3 rounded-lg bg-red-50 border border-red-200">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-red-600" />
                <div>
                  <p className="font-medium text-red-800">Emergency Maintenance</p>
                  <p className="text-sm text-red-600">(555) 123-4567</p>
                </div>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-blue-50 border border-blue-200">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-blue-600" />
                <div>
                  <p className="font-medium text-blue-800">Property Manager</p>
                  <p className="text-sm text-blue-600">manager@aetherproperties.com</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
