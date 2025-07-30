import React, { useState, useRef } from 'react'
import { WaterSystemLayout } from '@/components/hercules-sfms/WaterSystemLayout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { 
  Upload, 
  Settings, 
  Mail, 
  Clock, 
  Shield, 
  Plus,
  Send,
  Calendar,
  Database,
  BarChart3,
  FileText,
  Trash2,
  Edit,
  Save,
  PieChart,
  TrendingUp,
  Package,
  ListChecks,
  Download,
  Network,
  WifiIcon,
  AlertCircle,
  CheckCircle
} from 'lucide-react'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiRequest } from '@/lib/queryClient'

interface SMTPProfile {
  id: string
  name: string
  host: string
  port: string
  username: string
  password: string
  sender: string
}

interface EmailSchedule {
  enabled: boolean
  senderEmail: string
  recipientEmail: string
  sendTime: string
  includeDailyReport: boolean
  includeWeeklyReport: boolean
  includeMonthlyReport: boolean
  includeMaterialConsumptionReport: boolean
  includeDetailedReport: boolean
}

interface PLCConnectionSettings {
  ipAddress: string
  port: string
  rackNumber: string
  slotNumber: string
  connectionType: 'S7-300' | 'S7-400' | 'S7-1200' | 'S7-1500'
  timeout: string
  retryAttempts: string
  isConnected: boolean
  lastConnectionTest: string | null
}

// Mock data for demonstration
const mockSMTPProfiles: SMTPProfile[] = []

const mockEmailSchedule: EmailSchedule = {
  enabled: false,
  senderEmail: 'sender@example.com',
  recipientEmail: 'recipient@example.com',
  sendTime: '09:00',
  includeDailyReport: true,
  includeWeeklyReport: false,
  includeMonthlyReport: false,
  includeMaterialConsumptionReport: true,
  includeDetailedReport: false
}

export function Admin() {
  const queryClient = useQueryClient()
  const [currentLogo, setCurrentLogo] = useState<string | null>(null)
  const [smtpProfiles, setSMTPProfiles] = useState<SMTPProfile[]>(mockSMTPProfiles)
  const [emailSchedule, setEmailSchedule] = useState<EmailSchedule>(mockEmailSchedule)
  const [newProfile, setNewProfile] = useState<Omit<SMTPProfile, 'id'>>({
    name: '',
    host: '',
    port: '',
    username: '',
    password: '',
    sender: ''
  })
  const [testEmail, setTestEmail] = useState('')
  const [editingProfile, setEditingProfile] = useState<string | null>(null)
  const [plcConnection, setPLCConnection] = useState<PLCConnectionSettings>({
    ipAddress: '',
    port: '102',
    rackNumber: '0',
    slotNumber: '2',
    connectionType: 'S7-1500',
    timeout: '5000',
    retryAttempts: '3',
    isConnected: false,
    lastConnectionTest: null
  })
  const [connectionTestStatus, setConnectionTestStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle')
  const [connectionTestMessage, setConnectionTestMessage] = useState<string>('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Fetch current PLC connection settings
  const { data: plcSettingsData } = useQuery({
    queryKey: ['/api/plc/connection-settings']
  })

  // Update local state when data is fetched
  React.useEffect(() => {
    if (plcSettingsData) {
      setPLCConnection({
        ipAddress: plcSettingsData.ipAddress || '',
        port: plcSettingsData.port?.toString() || '102',
        rackNumber: plcSettingsData.rackNumber?.toString() || '0',
        slotNumber: plcSettingsData.slotNumber?.toString() || '2',
        connectionType: plcSettingsData.connectionType || 'S7-1500',
        timeout: plcSettingsData.timeout?.toString() || '5000',
        retryAttempts: plcSettingsData.retryAttempts?.toString() || '3',
        isConnected: plcSettingsData.isConnected || false,
        lastConnectionTest: plcSettingsData.lastConnectionTest || null
      })
    }
  }, [plcSettingsData])

  // Mutation for saving PLC connection settings
  const savePlcSettingsMutation = useMutation({
    mutationFn: (settings: Partial<PLCConnectionSettings>) => 
      apiRequest('/api/plc/connection-settings', 'PUT', {
        ...settings,
        port: parseInt(settings.port || '102'),
        rackNumber: parseInt(settings.rackNumber || '0'),
        slotNumber: parseInt(settings.slotNumber || '2'),
        timeout: parseInt(settings.timeout || '5000'),
        retryAttempts: parseInt(settings.retryAttempts || '3')
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/plc/connection-settings'] })
      alert('PLC connection settings saved successfully!')
    },
    onError: () => {
      alert('Failed to save PLC connection settings')
    }
  })

  // Mutation for testing PLC connection
  const testPLCConnectionMutation = useMutation({
    mutationFn: () => 
      apiRequest('/api/plc/connection-settings/test', 'POST', {
        ipAddress: plcConnection.ipAddress,
        port: parseInt(plcConnection.port),
        connectionType: plcConnection.connectionType,
        rackNumber: parseInt(plcConnection.rackNumber),
        slotNumber: parseInt(plcConnection.slotNumber)
      }),
    onMutate: () => {
      setConnectionTestStatus('testing')
      setConnectionTestMessage('Testing connection to PLC...')
    },
    onSuccess: (data) => {
      if (data.success) {
        setConnectionTestStatus('success')
        setConnectionTestMessage(data.message)
        setPLCConnection({
          ...plcConnection,
          isConnected: true,
          lastConnectionTest: data.timestamp
        })
      } else {
        setConnectionTestStatus('error')
        setConnectionTestMessage(data.message)
      }
      
      // Reset status after 5 seconds
      setTimeout(() => {
        setConnectionTestStatus('idle')
        setConnectionTestMessage('')
      }, 5000)
      
      queryClient.invalidateQueries({ queryKey: ['/api/plc/connection-settings'] })
    },
    onError: () => {
      setConnectionTestStatus('error')
      setConnectionTestMessage('Failed to test connection. Please check network settings.')
      
      setTimeout(() => {
        setConnectionTestStatus('idle')
        setConnectionTestMessage('')
      }, 5000)
    }
  })

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setCurrentLogo(e.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleAddProfile = () => {
    if (newProfile.name && newProfile.host && newProfile.port) {
      const profile: SMTPProfile = {
        ...newProfile,
        id: Date.now().toString()
      }
      setSMTPProfiles([...smtpProfiles, profile])
      setNewProfile({
        name: '',
        host: '',
        port: '',
        username: '',
        password: '',
        sender: ''
      })
    }
  }

  const handleDeleteProfile = (id: string) => {
    setSMTPProfiles(smtpProfiles.filter(profile => profile.id !== id))
  }

  const handleSendTestEmail = () => {
    if (testEmail) {
      // Simulate sending test email
      alert(`Test email would be sent to: ${testEmail}`)
    }
  }

  const handleSaveSchedule = () => {
    // Simulate saving email schedule
    alert('Email schedule saved successfully!')
  }

  const handleTestPLCConnection = async () => {
    testPLCConnectionMutation.mutate()
  }

  const handleSavePLCConnection = () => {
    savePlcSettingsMutation.mutate(plcConnection)
  }

  return (
    <WaterSystemLayout 
      title="Admin Panel" 
      subtitle="System administration and configuration"
    >
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        
        {/* Logo Upload Section */}
        <Card className="bg-slate-800/30 light:bg-white border-slate-700 light:border-gray-200 light:shadow-md">
          <CardHeader>
            <CardTitle className="text-white light:text-gray-900 flex items-center gap-3">
              <Upload className="h-6 w-6 text-cyan-400 light:text-blue-600" />
              Admin Panel - Upload Logo
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col space-y-4">
              <div>
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-blue-600 hover:bg-blue-700 text-white light:bg-blue-600 light:hover:bg-blue-700"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  CHOOSE FILE
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
                <p className="text-slate-400 light:text-gray-600 text-sm mt-2">
                  No file chosen
                </p>
              </div>
              
              <Button
                variant="outline"
                disabled={!currentLogo}
                className="w-fit border-slate-600 light:border-gray-400 text-slate-300 light:text-gray-600 hover:bg-slate-700 light:hover:bg-gray-100"
              >
                UPLOAD LOGO
              </Button>
              
              <div>
                <h3 className="text-white light:text-gray-900 font-medium mb-2">Current Logo:</h3>
                {currentLogo ? (
                  <img 
                    src={currentLogo} 
                    alt="Current Logo" 
                    className="max-w-xs max-h-32 object-contain border border-slate-600 light:border-gray-300 rounded"
                  />
                ) : (
                  <div className="w-64 h-16 bg-slate-700/50 light:bg-gray-100 rounded border border-slate-600 light:border-gray-300 flex items-center justify-center">
                    <span className="text-slate-400 light:text-gray-500 text-sm">No logo uploaded</span>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* PLC/SCADA Connection Settings */}
        <Card className="bg-slate-800/30 light:bg-white border-slate-700 light:border-gray-200 light:shadow-md">
          <CardHeader>
            <CardTitle className="text-white light:text-gray-900 flex items-center gap-3">
              <Network className="h-6 w-6 text-cyan-400 light:text-blue-600" />
              PLC/SCADA Connection Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div>
                <Label className="text-slate-300 light:text-gray-700 text-sm">PLC IP Address</Label>
                <Input
                  value={plcConnection.ipAddress}
                  onChange={(e) => setPLCConnection({...plcConnection, ipAddress: e.target.value})}
                  className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-900 mt-1"
                  placeholder="192.168.1.100"
                />
              </div>
              <div>
                <Label className="text-slate-300 light:text-gray-700 text-sm">Port</Label>
                <Input
                  value={plcConnection.port}
                  onChange={(e) => setPLCConnection({...plcConnection, port: e.target.value})}
                  className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-900 mt-1"
                  placeholder="102"
                />
              </div>
              <div>
                <Label className="text-slate-300 light:text-gray-700 text-sm">PLC Type</Label>
                <select
                  value={plcConnection.connectionType}
                  onChange={(e) => setPLCConnection({...plcConnection, connectionType: e.target.value as any})}
                  className="w-full bg-slate-700 light:bg-white border border-slate-600 light:border-gray-300 text-white light:text-gray-900 rounded-md px-3 py-2 mt-1"
                >
                  <option value="S7-300">S7-300</option>
                  <option value="S7-400">S7-400</option>
                  <option value="S7-1200">S7-1200</option>
                  <option value="S7-1500">S7-1500</option>
                </select>
              </div>
              <div>
                <Label className="text-slate-300 light:text-gray-700 text-sm">Rack Number</Label>
                <Input
                  value={plcConnection.rackNumber}
                  onChange={(e) => setPLCConnection({...plcConnection, rackNumber: e.target.value})}
                  className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-900 mt-1"
                  placeholder="0"
                />
              </div>
              <div>
                <Label className="text-slate-300 light:text-gray-700 text-sm">Slot Number</Label>
                <Input
                  value={plcConnection.slotNumber}
                  onChange={(e) => setPLCConnection({...plcConnection, slotNumber: e.target.value})}
                  className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-900 mt-1"
                  placeholder="2"
                />
              </div>
              <div>
                <Label className="text-slate-300 light:text-gray-700 text-sm">Timeout (ms)</Label>
                <Input
                  value={plcConnection.timeout}
                  onChange={(e) => setPLCConnection({...plcConnection, timeout: e.target.value})}
                  className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-900 mt-1"
                  placeholder="5000"
                />
              </div>
            </div>

            {/* Connection Status */}
            {connectionTestMessage && (
              <Alert className={`${
                connectionTestStatus === 'success' ? 'border-green-500 bg-green-900/20' :
                connectionTestStatus === 'error' ? 'border-red-500 bg-red-900/20' :
                'border-cyan-500 bg-cyan-900/20'
              }`}>
                <AlertDescription className={`${
                  connectionTestStatus === 'success' ? 'text-green-400' :
                  connectionTestStatus === 'error' ? 'text-red-400' :
                  'text-cyan-400'
                } flex items-center gap-2`}>
                  {connectionTestStatus === 'success' && <CheckCircle className="h-4 w-4" />}
                  {connectionTestStatus === 'error' && <AlertCircle className="h-4 w-4" />}
                  {connectionTestStatus === 'testing' && <WifiIcon className="h-4 w-4 animate-pulse" />}
                  {connectionTestMessage}
                </AlertDescription>
              </Alert>
            )}

            {/* Connection Info */}
            <div className="bg-slate-700/50 light:bg-blue-50 border border-cyan-500/30 light:border-blue-200 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <Database className="h-4 w-4 text-cyan-400 light:text-blue-600" />
                <h3 className="text-cyan-400 light:text-blue-800 font-semibold text-sm">Connection Information</h3>
              </div>
              <div className="space-y-1 text-xs">
                <p className="text-slate-300 light:text-blue-700">
                  • Status: {plcConnection.isConnected ? 
                    <span className="text-green-400">Connected</span> : 
                    <span className="text-red-400">Not Connected</span>
                  }
                </p>
                {plcConnection.lastConnectionTest && (
                  <p className="text-slate-300 light:text-blue-700">
                    • Last Test: {new Date(plcConnection.lastConnectionTest).toLocaleString()}
                  </p>
                )}
                <p className="text-slate-300 light:text-blue-700">
                  • Protocol: ISO-on-TCP (RFC1006)
                </p>
                <p className="text-slate-300 light:text-blue-700">
                  • Data Block: DB1999 (MASA Mix Line)
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3">
              <Button
                onClick={handleTestPLCConnection}
                variant="outline"
                disabled={connectionTestStatus === 'testing'}
                className="border-cyan-600 light:border-blue-600 text-cyan-400 light:text-blue-600 hover:bg-cyan-900/30 light:hover:bg-blue-50"
              >
                {connectionTestStatus === 'testing' ? (
                  <>
                    <WifiIcon className="h-4 w-4 mr-2 animate-pulse" />
                    Testing...
                  </>
                ) : (
                  <>
                    <WifiIcon className="h-4 w-4 mr-2" />
                    Test Connection
                  </>
                )}
              </Button>
              <Button
                onClick={handleSavePLCConnection}
                className="bg-green-600 hover:bg-green-700 text-white light:bg-green-600 light:hover:bg-green-700"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* SMTP Profiles Section */}
          <Card className="bg-slate-800/30 light:bg-white border-slate-700 light:border-gray-200 light:shadow-md">
            <CardHeader>
              <CardTitle className="text-white light:text-gray-900 flex items-center gap-3">
                <Mail className="h-6 w-6 text-cyan-400 light:text-blue-600" />
                SMTP Profiles
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {/* Available Profiles */}
              <div>
                <h3 className="text-white light:text-gray-900 font-medium mb-3">Available Profiles</h3>
                <div className="bg-slate-700/30 light:bg-gray-50 rounded-lg p-4 min-h-[100px]">
                  {smtpProfiles.length === 0 ? (
                    <p className="text-slate-400 light:text-gray-600 text-sm">No profiles added yet.</p>
                  ) : (
                    <div className="space-y-2">
                      {smtpProfiles.map((profile) => (
                        <div key={profile.id} className="flex items-center justify-between bg-slate-600/30 light:bg-white rounded p-3 border border-slate-600 light:border-gray-200">
                          <div>
                            <p className="text-white light:text-gray-900 font-medium">{profile.name}</p>
                            <p className="text-slate-400 light:text-gray-600 text-sm">{profile.host}:{profile.port}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setEditingProfile(profile.id)}
                              className="border-slate-600 light:border-gray-400 text-slate-300 light:text-gray-600"
                            >
                              <Edit className="h-3 w-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleDeleteProfile(profile.id)}
                              className="border-red-600 light:border-red-500 text-red-400 light:text-red-600 hover:bg-red-900/30 light:hover:bg-red-50"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Add New Profile */}
              <div>
                <h3 className="text-white light:text-gray-900 font-medium mb-3">Add New Profile</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <Label className="text-slate-300 light:text-gray-700 text-sm">Name</Label>
                    <Input
                      value={newProfile.name}
                      onChange={(e) => setNewProfile({...newProfile, name: e.target.value})}
                      className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-900 mt-1"
                      placeholder="Profile name"
                    />
                  </div>
                  <div>
                    <Label className="text-slate-300 light:text-gray-700 text-sm">Host</Label>
                    <Input
                      value={newProfile.host}
                      onChange={(e) => setNewProfile({...newProfile, host: e.target.value})}
                      className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-900 mt-1"
                      placeholder="smtp.example.com"
                    />
                  </div>
                  <div>
                    <Label className="text-slate-300 light:text-gray-700 text-sm">Port</Label>
                    <Input
                      value={newProfile.port}
                      onChange={(e) => setNewProfile({...newProfile, port: e.target.value})}
                      className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-900 mt-1"
                      placeholder="587"
                    />
                  </div>
                  <div>
                    <Label className="text-slate-300 light:text-gray-700 text-sm">Username</Label>
                    <Input
                      value={newProfile.username}
                      onChange={(e) => setNewProfile({...newProfile, username: e.target.value})}
                      className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-900 mt-1"
                      placeholder="username@example.com"
                    />
                  </div>
                  <div>
                    <Label className="text-slate-300 light:text-gray-700 text-sm">Password</Label>
                    <Input
                      type="password"
                      value={newProfile.password}
                      onChange={(e) => setNewProfile({...newProfile, password: e.target.value})}
                      className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-900 mt-1"
                      placeholder="••••••••"
                    />
                  </div>
                  <div>
                    <Label className="text-slate-300 light:text-gray-700 text-sm">Sender</Label>
                    <Input
                      value={newProfile.sender}
                      onChange={(e) => setNewProfile({...newProfile, sender: e.target.value})}
                      className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-900 mt-1"
                      placeholder="sender@example.com"
                    />
                  </div>
                </div>
                <Button
                  onClick={handleAddProfile}
                  className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white light:bg-blue-600 light:hover:bg-blue-700"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  ADD PROFILE
                </Button>
              </div>

              {/* Test Email */}
              <div>
                <h3 className="text-white light:text-gray-900 font-medium mb-3">Send Test Email from Active Profile</h3>
                <p className="text-slate-400 light:text-gray-600 text-sm mb-2">Recipient Email</p>
                <div className="flex gap-2">
                  <Input
                    value={testEmail}
                    onChange={(e) => setTestEmail(e.target.value)}
                    className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-900"
                    placeholder="test@example.com"
                  />
                  <Button
                    onClick={handleSendTestEmail}
                    disabled={!testEmail || smtpProfiles.length === 0}
                    className="bg-orange-600 hover:bg-orange-700 text-white light:bg-orange-600 light:hover:bg-orange-700 whitespace-nowrap"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    SEND TEST EMAIL
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Email Report Scheduler */}
          <Card className="bg-slate-800/30 light:bg-white border-slate-700 light:border-gray-200 light:shadow-md">
            <CardHeader>
              <CardTitle className="text-white light:text-gray-900 flex items-center gap-3">
                <Settings className="h-6 w-6 text-cyan-400 light:text-blue-600" />
                Email Report Scheduler
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              
              {/* Enable Reports */}
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="enable-reports"
                  checked={emailSchedule.enabled}
                  onCheckedChange={(checked) => 
                    setEmailSchedule({...emailSchedule, enabled: !!checked})
                  }
                  className="border-slate-600 light:border-gray-400"
                />
                <Label htmlFor="enable-reports" className="text-white light:text-gray-900 font-medium">
                  Enable Daily Email Reports
                </Label>
              </div>

              {/* Email Configuration */}
              <div className="space-y-4">
                <div>
                  <Label className="text-slate-300 light:text-gray-700 text-sm">Sender Email</Label>
                  <div className="flex items-center mt-1">
                    <Mail className="h-4 w-4 text-slate-400 light:text-gray-500 mr-2" />
                    <Input
                      value={emailSchedule.senderEmail}
                      onChange={(e) => setEmailSchedule({...emailSchedule, senderEmail: e.target.value})}
                      className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-900"
                      placeholder="sender@example.com"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-slate-300 light:text-gray-700 text-sm">Recipient Email</Label>
                  <div className="flex items-center mt-1">
                    <Mail className="h-4 w-4 text-slate-400 light:text-gray-500 mr-2" />
                    <Input
                      value={emailSchedule.recipientEmail}
                      onChange={(e) => setEmailSchedule({...emailSchedule, recipientEmail: e.target.value})}
                      className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-900"
                      placeholder="recipient@example.com"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-slate-300 light:text-gray-700 text-sm">Time to Send (24h format)</Label>
                  <div className="flex items-center mt-1">
                    <Clock className="h-4 w-4 text-slate-400 light:text-gray-500 mr-2" />
                    <Input
                      type="time"
                      value={emailSchedule.sendTime}
                      onChange={(e) => setEmailSchedule({...emailSchedule, sendTime: e.target.value})}
                      className="bg-slate-700 light:bg-white border-slate-600 light:border-gray-300 text-white light:text-gray-900"
                    />
                  </div>
                </div>
              </div>

              {/* Report Content Options */}
              <div>
                <h3 className="text-white light:text-gray-900 font-medium mb-3">What to include in the report:</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="include-daily"
                      checked={emailSchedule.includeDailyReport}
                      onCheckedChange={(checked) => 
                        setEmailSchedule({...emailSchedule, includeDailyReport: !!checked})
                      }
                      className="border-slate-600 light:border-gray-400"
                    />
                    <Label htmlFor="include-daily" className="text-slate-300 light:text-gray-700 flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Daily Report
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="include-weekly"
                      checked={emailSchedule.includeWeeklyReport}
                      onCheckedChange={(checked) => 
                        setEmailSchedule({...emailSchedule, includeWeeklyReport: !!checked})
                      }
                      className="border-slate-600 light:border-gray-400"
                    />
                    <Label htmlFor="include-weekly" className="text-slate-300 light:text-gray-700 flex items-center gap-2">
                      <BarChart3 className="h-4 w-4" />
                      Weekly Report
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="include-monthly"
                      checked={emailSchedule.includeMonthlyReport}
                      onCheckedChange={(checked) => 
                        setEmailSchedule({...emailSchedule, includeMonthlyReport: !!checked})
                      }
                      className="border-slate-600 light:border-gray-400"
                    />
                    <Label htmlFor="include-monthly" className="text-slate-300 light:text-gray-700 flex items-center gap-2">
                      <PieChart className="h-4 w-4" />
                      Monthly Report
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="include-material"
                      checked={emailSchedule.includeMaterialConsumptionReport}
                      onCheckedChange={(checked) => 
                        setEmailSchedule({...emailSchedule, includeMaterialConsumptionReport: !!checked})
                      }
                      className="border-slate-600 light:border-gray-400"
                    />
                    <Label htmlFor="include-material" className="text-slate-300 light:text-gray-700 flex items-center gap-2">
                      <Package className="h-4 w-4" />
                      Material Consumption Report
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="include-detailed"
                      checked={emailSchedule.includeDetailedReport}
                      onCheckedChange={(checked) => 
                        setEmailSchedule({...emailSchedule, includeDetailedReport: !!checked})
                      }
                      className="border-slate-600 light:border-gray-400"
                    />
                    <Label htmlFor="include-detailed" className="text-slate-300 light:text-gray-700 flex items-center gap-2">
                      <ListChecks className="h-4 w-4" />
                      Detailed Report
                    </Label>
                  </div>
                </div>
              </div>

              {/* Save Button */}
              <Button
                onClick={handleSaveSchedule}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white light:bg-blue-600 light:hover:bg-blue-700"
              >
                <Save className="h-4 w-4 mr-2" />
                SAVE SCHEDULE
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </WaterSystemLayout>
  )
}