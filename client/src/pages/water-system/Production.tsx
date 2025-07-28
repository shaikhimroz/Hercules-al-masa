import React, { useState } from 'react'
import { WaterSystemLayout } from '../../components/water-system/WaterSystemLayout'
import { KPICard } from '../../components/water-system/KPICard'
import { Plus, Edit, Trash2, BookOpen, Beaker, Save, X, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

// Recipe management data structures
interface Recipe {
  id: string
  recipeCode: string
  recipeName: string
  category: string
  description: string
  ingredients: Ingredient[]
  batchSize: number
  processingTime: number
  temperature: number
  instructions: string
  status: 'Active' | 'Draft' | 'Archived'
  createdAt: string
  lastModified: string
  version: number
}

interface Ingredient {
  id: string
  materialCode: string
  materialName: string
  quantity: number
  unit: string
  percentage: number
  criticalParameter: boolean
}

// Mock recipe data
const mockRecipes: Recipe[] = [
  {
    id: 'RCP-001',
    recipeCode: 'WTR-001',
    recipeName: 'Premium Water Treatment Formula',
    category: 'Water Treatment',
    description: 'Advanced water purification formula for high-quality output',
    ingredients: [
      { id: '1', materialCode: 'ALM-001', materialName: 'Aluminum Sulfate', quantity: 25.5, unit: 'kg', percentage: 15.2, criticalParameter: true },
      { id: '2', materialCode: 'CLR-002', materialName: 'Chlorine Solution', quantity: 12.3, unit: 'L', percentage: 8.7, criticalParameter: true },
      { id: '3', materialCode: 'LME-003', materialName: 'Lime Powder', quantity: 8.9, unit: 'kg', percentage: 5.1, criticalParameter: false }
    ],
    batchSize: 1000,
    processingTime: 45,
    temperature: 22.5,
    instructions: 'Mix aluminum sulfate first, add chlorine slowly while stirring, finally add lime powder.',
    status: 'Active',
    createdAt: '2025-01-20T08:00:00Z',
    lastModified: '2025-01-25T14:30:00Z',
    version: 3
  },
  {
    id: 'RCP-002',
    recipeCode: 'WTR-002',
    recipeName: 'Industrial Process Water',
    category: 'Industrial',
    description: 'Standard industrial water processing recipe',
    ingredients: [
      { id: '4', materialCode: 'FRC-001', materialName: 'Ferric Chloride', quantity: 18.2, unit: 'kg', percentage: 12.4, criticalParameter: true },
      { id: '5', materialCode: 'POL-002', materialName: 'Polyelectrolyte', quantity: 3.5, unit: 'kg', percentage: 2.8, criticalParameter: false }
    ],
    batchSize: 1500,
    processingTime: 35,
    temperature: 20.0,
    instructions: 'Add ferric chloride gradually while maintaining pH levels, then introduce polyelectrolyte.',
    status: 'Active',
    createdAt: '2025-01-18T10:15:00Z',
    lastModified: '2025-01-24T09:45:00Z',
    version: 2
  },
  {
    id: 'RCP-003',
    recipeCode: 'WTR-003',
    recipeName: 'Drinking Water Purification',
    category: 'Drinking Water',
    description: 'High-grade drinking water purification formula',
    ingredients: [
      { id: '6', materialCode: 'ACT-001', materialName: 'Activated Carbon', quantity: 15.0, unit: 'kg', percentage: 9.8, criticalParameter: true },
      { id: '7', materialCode: 'UVD-002', materialName: 'UV Disinfectant', quantity: 2.1, unit: 'L', percentage: 1.2, criticalParameter: true },
      { id: '8', materialCode: 'FLT-003', materialName: 'Filter Aid', quantity: 5.8, unit: 'kg', percentage: 3.7, criticalParameter: false }
    ],
    batchSize: 2000,
    processingTime: 60,
    temperature: 18.5,
    instructions: 'Pre-filter through activated carbon, apply UV treatment, add filter aid for final clarification.',
    status: 'Draft',
    createdAt: '2025-01-22T16:20:00Z',
    lastModified: '2025-01-26T11:10:00Z',
    version: 1
  }
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Active':
      return 'text-green-400 bg-green-500/10 border-green-500/20'
    case 'Draft':
      return 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20'
    case 'Archived':
      return 'text-slate-400 bg-slate-500/10 border-slate-500/20'
    default:
      return 'text-slate-400 bg-slate-500/10 border-slate-500/20'
  }
}

export function Production() {
  const [recipes, setRecipes] = useState<Recipe[]>(mockRecipes)
  const [isAddingRecipe, setIsAddingRecipe] = useState(false)
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null)
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null)
  const [searchFilter, setSearchFilter] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')

  // New recipe form state
  const [newRecipe, setNewRecipe] = useState({
    recipeCode: '',
    recipeName: '',
    category: '',
    description: '',
    batchSize: '',
    processingTime: '',
    temperature: '',
    instructions: ''
  })

  const [ingredients, setIngredients] = useState<Ingredient[]>([])

  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.recipeName.toLowerCase().includes(searchFilter.toLowerCase()) ||
                         recipe.recipeCode.toLowerCase().includes(searchFilter.toLowerCase())
    const matchesCategory = !categoryFilter || categoryFilter === 'all' || recipe.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  const handleAddRecipe = () => {
    const recipe: Recipe = {
      id: `RCP-${Date.now()}`,
      recipeCode: newRecipe.recipeCode,
      recipeName: newRecipe.recipeName,
      category: newRecipe.category,
      description: newRecipe.description,
      ingredients: ingredients,
      batchSize: parseInt(newRecipe.batchSize),
      processingTime: parseInt(newRecipe.processingTime),
      temperature: parseFloat(newRecipe.temperature),
      instructions: newRecipe.instructions,
      status: 'Draft',
      createdAt: new Date().toISOString(),
      lastModified: new Date().toISOString(),
      version: 1
    }

    setRecipes([...recipes, recipe])
    setIsAddingRecipe(false)
    resetForm()
  }

  const resetForm = () => {
    setNewRecipe({
      recipeCode: '',
      recipeName: '',
      category: '',
      description: '',
      batchSize: '',
      processingTime: '',
      temperature: '',
      instructions: ''
    })
    setIngredients([])
  }

  const addIngredient = () => {
    const newIngredient: Ingredient = {
      id: Date.now().toString(),
      materialCode: '',
      materialName: '',
      quantity: 0,
      unit: 'kg',
      percentage: 0,
      criticalParameter: false
    }
    setIngredients([...ingredients, newIngredient])
  }

  return (
    <WaterSystemLayout 
      title="Recipe Management" 
      subtitle="Create, manage, and optimize production recipes and formulations"
    >
      <div className="space-y-6">
        
        {/* Recipe Management KPIs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <KPICard
            title="ACTIVE RECIPES"
            value={recipes.filter(r => r.status === 'Active').length.toString()}
            subtitle="Production Ready"
            icon="activity"
            color="green"
            chartType="line"
          />
          <KPICard
            title="DRAFT RECIPES"
            value={recipes.filter(r => r.status === 'Draft').length.toString()}
            subtitle="Under Development"
            icon="gauge"
            color="yellow"
            chartType="circle"
          />
          <KPICard
            title="TOTAL RECIPES"
            value={recipes.length.toString()}
            subtitle="All Formulations"
            icon="activity"
            color="blue"
            chartType="bar"
          />
          <KPICard
            title="CATEGORIES"
            value={Array.from(new Set(recipes.map(r => r.category))).length.toString()}
            subtitle="Recipe Types"
            icon="gauge"
            color="purple"
            chartType="gauge"
          />
        </div>

        {/* Recipe Management Header */}
        <div className="bg-slate-950/50 light:bg-white border border-slate-700/30 light:border-gray-200 rounded-lg backdrop-blur-sm light:shadow-lg">
          <div className="p-6 border-b border-slate-700/30 light:border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <BookOpen className="h-6 w-6 text-cyan-400 light:text-blue-600" />
                <h3 className="text-lg font-semibold text-white light:text-gray-900">Recipe Library</h3>
              </div>
              <Dialog open={isAddingRecipe} onOpenChange={setIsAddingRecipe}>
                <DialogTrigger asChild>
                  <Button className="bg-cyan-600 hover:bg-cyan-700 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    New Recipe
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-slate-900 border-slate-700">
                  <DialogHeader>
                    <DialogTitle className="text-white flex items-center">
                      <Beaker className="h-5 w-5 mr-2 text-cyan-400" />
                      Create New Recipe
                    </DialogTitle>
                  </DialogHeader>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                    {/* Basic Information */}
                    <div className="space-y-4">
                      <h4 className="text-sm font-medium text-cyan-400 uppercase tracking-wide">Basic Information</h4>
                      
                      <div>
                        <Label htmlFor="recipeCode" className="text-slate-300">Recipe Code</Label>
                        <Input
                          id="recipeCode"
                          value={newRecipe.recipeCode}
                          onChange={(e) => setNewRecipe({...newRecipe, recipeCode: e.target.value})}
                          placeholder="WTR-004"
                          className="bg-slate-800 border-slate-700 text-white"
                        />
                      </div>

                      <div>
                        <Label htmlFor="recipeName" className="text-slate-300">Recipe Name</Label>
                        <Input
                          id="recipeName"
                          value={newRecipe.recipeName}
                          onChange={(e) => setNewRecipe({...newRecipe, recipeName: e.target.value})}
                          placeholder="Enter recipe name"
                          className="bg-slate-800 border-slate-700 text-white"
                        />
                      </div>

                      <div>
                        <Label htmlFor="category" className="text-slate-300">Category</Label>
                        <Select value={newRecipe.category} onValueChange={(value) => setNewRecipe({...newRecipe, category: value})}>
                          <SelectTrigger className="bg-slate-800 border-slate-700 text-white">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent className="bg-slate-800 border-slate-700">
                            <SelectItem value="Water Treatment">Water Treatment</SelectItem>
                            <SelectItem value="Industrial">Industrial</SelectItem>
                            <SelectItem value="Drinking Water">Drinking Water</SelectItem>
                            <SelectItem value="Chemical Processing">Chemical Processing</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="description" className="text-slate-300">Description</Label>
                        <Textarea
                          id="description"
                          value={newRecipe.description}
                          onChange={(e) => setNewRecipe({...newRecipe, description: e.target.value})}
                          placeholder="Describe the recipe purpose and usage"
                          className="bg-slate-800 border-slate-700 text-white"
                          rows={3}
                        />
                      </div>
                    </div>

                    {/* Process Parameters */}
                    <div className="space-y-4">
                      <h4 className="text-sm font-medium text-cyan-400 uppercase tracking-wide">Process Parameters</h4>
                      
                      <div>
                        <Label htmlFor="batchSize" className="text-slate-300">Batch Size (L)</Label>
                        <Input
                          id="batchSize"
                          type="number"
                          value={newRecipe.batchSize}
                          onChange={(e) => setNewRecipe({...newRecipe, batchSize: e.target.value})}
                          placeholder="1000"
                          className="bg-slate-800 border-slate-700 text-white"
                        />
                      </div>

                      <div>
                        <Label htmlFor="processingTime" className="text-slate-300">Processing Time (min)</Label>
                        <Input
                          id="processingTime"
                          type="number"
                          value={newRecipe.processingTime}
                          onChange={(e) => setNewRecipe({...newRecipe, processingTime: e.target.value})}
                          placeholder="45"
                          className="bg-slate-800 border-slate-700 text-white"
                        />
                      </div>

                      <div>
                        <Label htmlFor="temperature" className="text-slate-300">Temperature (°C)</Label>
                        <Input
                          id="temperature"
                          type="number"
                          step="0.1"
                          value={newRecipe.temperature}
                          onChange={(e) => setNewRecipe({...newRecipe, temperature: e.target.value})}
                          placeholder="22.5"
                          className="bg-slate-800 border-slate-700 text-white"
                        />
                      </div>

                      <div>
                        <Label htmlFor="instructions" className="text-slate-300">Processing Instructions</Label>
                        <Textarea
                          id="instructions"
                          value={newRecipe.instructions}
                          onChange={(e) => setNewRecipe({...newRecipe, instructions: e.target.value})}
                          placeholder="Step-by-step processing instructions"
                          className="bg-slate-800 border-slate-700 text-white"
                          rows={3}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Ingredients Section */}
                  <div className="mt-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-sm font-medium text-cyan-400 uppercase tracking-wide">Recipe Ingredients</h4>
                      <Button onClick={addIngredient} size="sm" variant="outline" className="border-slate-700 text-slate-300">
                        <Plus className="h-3 w-3 mr-1" />
                        Add Ingredient
                      </Button>
                    </div>

                    {ingredients.length === 0 ? (
                      <div className="text-center py-8 text-slate-400">
                        <AlertCircle className="h-8 w-8 mx-auto mb-2 opacity-50" />
                        <p>No ingredients added yet. Click "Add Ingredient" to start building your recipe.</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {ingredients.map((ingredient, index) => (
                          <div key={ingredient.id} className="grid grid-cols-5 gap-3 p-3 bg-slate-800/50 rounded-lg">
                            <Input
                              placeholder="Material Code"
                              value={ingredient.materialCode}
                              onChange={(e) => {
                                const updated = [...ingredients]
                                updated[index].materialCode = e.target.value
                                setIngredients(updated)
                              }}
                              className="bg-slate-800 border-slate-700 text-white text-sm"
                            />
                            <Input
                              placeholder="Material Name"
                              value={ingredient.materialName}
                              onChange={(e) => {
                                const updated = [...ingredients]
                                updated[index].materialName = e.target.value
                                setIngredients(updated)
                              }}
                              className="bg-slate-800 border-slate-700 text-white text-sm"
                            />
                            <Input
                              type="number"
                              placeholder="Quantity"
                              value={ingredient.quantity}
                              onChange={(e) => {
                                const updated = [...ingredients]
                                updated[index].quantity = parseFloat(e.target.value) || 0
                                setIngredients(updated)
                              }}
                              className="bg-slate-800 border-slate-700 text-white text-sm"
                            />
                            <Select 
                              value={ingredient.unit} 
                              onValueChange={(value) => {
                                const updated = [...ingredients]
                                updated[index].unit = value
                                setIngredients(updated)
                              }}
                            >
                              <SelectTrigger className="bg-slate-800 border-slate-700 text-white text-sm">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="bg-slate-800 border-slate-700">
                                <SelectItem value="kg">kg</SelectItem>
                                <SelectItem value="L">L</SelectItem>
                                <SelectItem value="g">g</SelectItem>
                                <SelectItem value="mL">mL</SelectItem>
                              </SelectContent>
                            </Select>
                            <Button
                              onClick={() => setIngredients(ingredients.filter((_, i) => i !== index))}
                              size="sm"
                              variant="outline"
                              className="border-red-500/30 text-red-400 hover:bg-red-500/10"
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-slate-700">
                    <Button 
                      onClick={() => setIsAddingRecipe(false)}
                      variant="outline" 
                      className="border-slate-700 text-slate-300"
                    >
                      Cancel
                    </Button>
                    <Button 
                      onClick={handleAddRecipe}
                      className="bg-cyan-600 hover:bg-cyan-700 text-white"
                    >
                      <Save className="h-4 w-4 mr-2" />
                      Save Recipe
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Filters */}
          <div className="p-4 border-b border-slate-700/30 light:border-gray-200">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <Input
                  placeholder="Search recipes by name or code..."
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  className="bg-slate-800/50 light:bg-gray-50 border-slate-700 light:border-gray-300 text-white light:text-gray-900"
                />
              </div>
              <div className="w-48">
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="bg-slate-800/50 light:bg-gray-50 border-slate-700 light:border-gray-300 text-white light:text-gray-900">
                    <SelectValue placeholder="All Categories" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-800 light:bg-white border-slate-700 light:border-gray-200">
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="Water Treatment">Water Treatment</SelectItem>
                    <SelectItem value="Industrial">Industrial</SelectItem>
                    <SelectItem value="Drinking Water">Drinking Water</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Recipe Table */}
          <div className="p-6">
            <div className="rounded-md border border-slate-700/30 light:border-gray-200">
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-700/30 light:border-gray-200 hover:bg-slate-800/50 light:hover:bg-gray-50">
                    <TableHead className="text-white light:text-gray-900 font-semibold">Recipe Code</TableHead>
                    <TableHead className="text-white light:text-gray-900 font-semibold">Recipe Name</TableHead>
                    <TableHead className="text-white light:text-gray-900 font-semibold">Category</TableHead>
                    <TableHead className="text-white light:text-gray-900 font-semibold">Batch Size</TableHead>
                    <TableHead className="text-white light:text-gray-900 font-semibold">Processing Time</TableHead>
                    <TableHead className="text-white light:text-gray-900 font-semibold">Status</TableHead>
                    <TableHead className="text-white light:text-gray-900 font-semibold">Version</TableHead>
                    <TableHead className="text-white light:text-gray-900 font-semibold">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredRecipes.map((recipe) => (
                    <TableRow key={recipe.id} className="border-slate-700/30 light:border-gray-200 hover:bg-slate-800/30 light:hover:bg-gray-50 transition-colors">
                      <TableCell className="text-cyan-400 light:text-blue-600 font-medium">{recipe.recipeCode}</TableCell>
                      <TableCell className="text-white light:text-gray-900">{recipe.recipeName}</TableCell>
                      <TableCell className="text-slate-300 light:text-gray-700">{recipe.category}</TableCell>
                      <TableCell className="text-slate-300 light:text-gray-700">{recipe.batchSize}L</TableCell>
                      <TableCell className="text-slate-300 light:text-gray-700">{recipe.processingTime} min</TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(recipe.status)}`}>
                          {recipe.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-slate-300 light:text-gray-700">v{recipe.version}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline" className="border-slate-700 light:border-gray-300 text-slate-300 light:text-gray-700 hover:text-cyan-400 light:hover:text-blue-600">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="outline" className="border-slate-700 light:border-gray-300 text-slate-300 light:text-gray-700 hover:text-red-400">
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>
      </div>
    </WaterSystemLayout>
  )
}