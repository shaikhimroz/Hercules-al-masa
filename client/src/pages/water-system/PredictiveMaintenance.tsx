import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { 
  Activity, 
  AlertTriangle, 
  Brain, 
  Cpu, 
  Gauge, 
  Settings, 
  TrendingUp, 
  Wrench,
  Zap,
  CheckCircle,
  Clock,
  AlertCircle,
  BarChart3,
  Bot
} from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

interface Equipment {
  id: number;
  equipmentId: string;
  name: string;
  type: string;
  manufacturer: string;
  model: string;
  serialNumber: string;
  location: string;
  zone: string;
  criticality: 'low' | 'medium' | 'high' | 'critical';
  operatingHours: number;
  healthScore: number;
  status: 'operational' | 'warning' | 'critical' | 'maintenance' | 'offline';
  lastMaintenanceDate?: string;
  nextScheduledMaintenance?: string;
}

interface FailurePrediction {
  id: number;
  equipmentId: number;
  predictionType: string;
  failureProbability: number;
  confidenceLevel: number;
  timeToFailure: number | null;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  rootCause: string;
  recommendations: string;
  sensorAnalysis: string;
  predictionModel: string;
  modelAccuracy: number;
  isActive: boolean;
  createdAt: string;
}

interface MaintenanceWorkOrder {
  id: number;
  workOrderNumber: string;
  equipmentId: number;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  type: 'predictive' | 'preventive' | 'corrective' | 'emergency';
  title: string;
  description: string;
  estimatedDuration: number;
  estimatedCost: number;
  status: 'pending' | 'scheduled' | 'in_progress' | 'completed' | 'cancelled';
  assignedTo?: string;
  scheduledStart?: string;
  createdAt: string;
}

const statusColors = {
  operational: 'bg-green-500',
  warning: 'bg-yellow-500',
  critical: 'bg-red-500',
  maintenance: 'bg-blue-500',
  offline: 'bg-gray-500'
};

const criticalityColors = {
  low: 'text-green-600 bg-green-100',
  medium: 'text-yellow-600 bg-yellow-100',
  high: 'text-orange-600 bg-orange-100',
  critical: 'text-red-600 bg-red-100'
};

const riskColors = {
  low: 'text-green-600 bg-green-100',
  medium: 'text-yellow-600 bg-yellow-100',
  high: 'text-orange-600 bg-orange-100',
  critical: 'text-red-600 bg-red-100'
};

const priorityColors = {
  low: 'text-green-600 bg-green-100',
  medium: 'text-yellow-600 bg-yellow-100',
  high: 'text-orange-600 bg-orange-100',
  urgent: 'text-red-600 bg-red-100'
};

export default function PredictiveMaintenance() {
  const queryClient = useQueryClient();

  // Fetch equipment data
  const { data: equipment = [], isLoading: equipmentLoading } = useQuery<Equipment[]>({
    queryKey: ['/api/equipment'],
  });

  // Fetch active failure predictions
  const { data: predictions = [], isLoading: predictionsLoading } = useQuery<FailurePrediction[]>({
    queryKey: ['/api/failure-predictions/active'],
  });

  // Fetch maintenance work orders
  const { data: workOrders = [], isLoading: workOrdersLoading } = useQuery<MaintenanceWorkOrder[]>({
    queryKey: ['/api/maintenance-work-orders'],
  });

  // AI Analysis mutation
  const analyzeEquipment = useMutation({
    mutationFn: async (equipmentId: number) => {
      const response = await fetch(`/api/equipment/${equipmentId}/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (!response.ok) {
        throw new Error('Analysis failed');
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/failure-predictions/active'] });
    },
  });

  // Calculate KPIs
  const totalEquipment = equipment.length;
  const operationalEquipment = equipment.filter(e => e.status === 'operational').length;
  const criticalAlerts = predictions.filter(p => p.riskLevel === 'critical').length;
  const avgHealthScore = equipment.length > 0 
    ? Math.round(equipment.reduce((sum, e) => sum + (e.healthScore || 100), 0) / equipment.length)
    : 100;
  const pendingWorkOrders = workOrders.filter(w => w.status === 'pending').length;
  const activePredictions = predictions.filter(p => p.isActive).length;

  if (equipmentLoading || predictionsLoading || workOrdersLoading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Bot className="h-8 w-8 text-cyan-400" />
            AI Predictive Maintenance
          </h1>
          <p className="text-gray-400 mt-1">Advanced machine learning for proactive equipment maintenance</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full text-sm font-medium flex items-center gap-2">
            <Brain className="h-4 w-4" />
            Claude 4.0 Powered
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Total Equipment</p>
                <p className="text-2xl font-bold text-white">{totalEquipment}</p>
              </div>
              <Settings className="h-8 w-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Operational</p>
                <p className="text-2xl font-bold text-green-400">{operationalEquipment}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Critical Alerts</p>
                <p className="text-2xl font-bold text-red-400">{criticalAlerts}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Avg Health Score</p>
                <p className="text-2xl font-bold text-cyan-400">{avgHealthScore}%</p>
              </div>
              <Gauge className="h-8 w-8 text-cyan-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Pending Work Orders</p>
                <p className="text-2xl font-bold text-yellow-400">{pendingWorkOrders}</p>
              </div>
              <Clock className="h-8 w-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">AI Predictions</p>
                <p className="text-2xl font-bold text-purple-400">{activePredictions}</p>
              </div>
              <Brain className="h-8 w-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="equipment" className="space-y-4">
        <TabsList className="bg-gray-800 border-gray-700">
          <TabsTrigger value="equipment" className="text-gray-300 data-[state=active]:text-white">
            Equipment Fleet
          </TabsTrigger>
          <TabsTrigger value="predictions" className="text-gray-300 data-[state=active]:text-white">
            AI Predictions
          </TabsTrigger>
          <TabsTrigger value="workorders" className="text-gray-300 data-[state=active]:text-white">
            Work Orders
          </TabsTrigger>
        </TabsList>

        {/* Equipment Fleet Tab */}
        <TabsContent value="equipment" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {equipment.map((item) => (
              <Card key={item.id} className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg text-white flex items-center gap-2">
                      <Cpu className="h-5 w-5 text-blue-400" />
                      {item.name}
                    </CardTitle>
                    <div className={`w-3 h-3 rounded-full ${statusColors[item.status]}`}></div>
                  </div>
                  <CardDescription className="text-gray-400">
                    {item.manufacturer} {item.model} • {item.location}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-400">Criticality</span>
                    <Badge className={`text-xs ${criticalityColors[item.criticality]}`}>
                      {item.criticality.toUpperCase()}
                    </Badge>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Health Score</span>
                      <span className="text-sm font-medium text-white">{item.healthScore || 100}%</span>
                    </div>
                    <Progress 
                      value={item.healthScore || 100} 
                      className="h-2 bg-gray-700"
                    />
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Operating Hours</span>
                    <span className="text-white font-medium">{item.operatingHours?.toLocaleString() || 0}h</span>
                  </div>

                  <Button 
                    className="w-full bg-cyan-600 hover:bg-cyan-700 text-white"
                    onClick={() => analyzeEquipment.mutate(item.id)}
                    disabled={analyzeEquipment.isPending}
                  >
                    {analyzeEquipment.isPending ? (
                      <div className="flex items-center gap-2">
                        <Activity className="h-4 w-4 animate-spin" />
                        Analyzing...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Brain className="h-4 w-4" />
                        Run AI Analysis
                      </div>
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* AI Predictions Tab */}
        <TabsContent value="predictions" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {predictions.map((prediction) => {
              const equipmentItem = equipment.find(e => e.id === prediction.equipmentId);
              return (
                <Card key={prediction.id} className="bg-gray-800 border-gray-700">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white flex items-center gap-2">
                        <AlertCircle className="h-5 w-5 text-orange-400" />
                        {prediction.predictionType.replace(/_/g, ' ').toUpperCase()}
                      </CardTitle>
                      <Badge className={`${riskColors[prediction.riskLevel]}`}>
                        {prediction.riskLevel.toUpperCase()} RISK
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-400">
                      {equipmentItem?.name} • {new Date(prediction.createdAt).toLocaleDateString()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-sm text-gray-400">Failure Probability</span>
                        <div className="flex items-center gap-2 mt-1">
                          <Progress 
                            value={prediction.failureProbability * 100} 
                            className="h-2 bg-gray-700 flex-1"
                          />
                          <span className="text-sm font-medium text-white">
                            {Math.round(prediction.failureProbability * 100)}%
                          </span>
                        </div>
                      </div>
                      <div>
                        <span className="text-sm text-gray-400">Confidence</span>
                        <div className="flex items-center gap-2 mt-1">
                          <Progress 
                            value={prediction.confidenceLevel * 100} 
                            className="h-2 bg-gray-700 flex-1"
                          />
                          <span className="text-sm font-medium text-white">
                            {Math.round(prediction.confidenceLevel * 100)}%
                          </span>
                        </div>
                      </div>
                    </div>

                    {prediction.timeToFailure && (
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-400">Time to Failure</span>
                        <span className="text-sm font-medium text-red-400">
                          {Math.round(prediction.timeToFailure)} hours
                        </span>
                      </div>
                    )}

                    <div>
                      <span className="text-sm text-gray-400 block mb-2">Root Cause</span>
                      <p className="text-sm text-white bg-gray-900 p-3 rounded border border-gray-600">
                        {prediction.rootCause}
                      </p>
                    </div>

                    <div>
                      <span className="text-sm text-gray-400 block mb-2">AI Recommendations</span>
                      <div className="text-sm text-white bg-gray-900 p-3 rounded border border-gray-600">
                        {JSON.parse(prediction.recommendations || '[]').map((rec: string, index: number) => (
                          <div key={index} className="flex items-start gap-2 mb-1 last:mb-0">
                            <span className="text-cyan-400">•</span>
                            <span>{rec}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Model Accuracy</span>
                      <span className="text-cyan-400 font-medium">
                        {Math.round((prediction.modelAccuracy || 0.89) * 100)}%
                      </span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          
          {predictions.length === 0 && (
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-8 text-center">
                <Brain className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-white mb-2">No Active Predictions</h3>
                <p className="text-gray-400 mb-4">Run AI analysis on equipment to generate failure predictions</p>
                <Button 
                  className="bg-cyan-600 hover:bg-cyan-700 text-white"
                  onClick={() => window.location.reload()}
                >
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Refresh Data
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        {/* Work Orders Tab */}
        <TabsContent value="workorders" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {workOrders.map((order) => {
              const equipmentItem = equipment.find(e => e.id === order.equipmentId);
              return (
                <Card key={order.id} className="bg-gray-800 border-gray-700">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg text-white flex items-center gap-2">
                        <Wrench className="h-5 w-5 text-green-400" />
                        {order.workOrderNumber}
                      </CardTitle>
                      <Badge className={`text-xs ${priorityColors[order.priority]}`}>
                        {order.priority.toUpperCase()}
                      </Badge>
                    </div>
                    <CardDescription className="text-gray-400">
                      {equipmentItem?.name} • {order.type.toUpperCase()}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <h4 className="text-sm font-medium text-white mb-1">{order.title}</h4>
                      <p className="text-sm text-gray-400">{order.description}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-400">Duration</span>
                        <div className="text-white font-medium">{order.estimatedDuration}h</div>
                      </div>
                      <div>
                        <span className="text-gray-400">Cost</span>
                        <div className="text-white font-medium">${order.estimatedCost?.toLocaleString()}</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Status</span>
                      <Badge 
                        variant={order.status === 'completed' ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        {order.status.replace('_', ' ').toUpperCase()}
                      </Badge>
                    </div>

                    {order.scheduledStart && (
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">Scheduled</span>
                        <span className="text-white font-medium">
                          {new Date(order.scheduledStart).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {workOrders.length === 0 && (
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-8 text-center">
                <Wrench className="h-12 w-12 text-gray-500 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-white mb-2">No Work Orders</h3>
                <p className="text-gray-400">Work orders will be generated based on AI predictions</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}