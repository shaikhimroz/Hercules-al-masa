import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { insertBinMaterialSchema, type InsertBinMaterial, type BinMaterial } from '@shared/schema'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from '@/components/ui/form'

interface BinMaterialFormProps {
  binMaterial?: BinMaterial
  onSubmit: (data: InsertBinMaterial) => void
  onCancel: () => void
  isLoading?: boolean
}

const materialOptions = [
  'Corn', 'Wheat Feed', 'Soybean', 'Barley', 'Rice Meal', 'Mixed Feed', 
  'Oat Meal', 'Sunflower Meal', 'Canola Meal', 'Pea Protein'
]

export function BinMaterialForm({ binMaterial, onSubmit, onCancel, isLoading }: BinMaterialFormProps) {
  const form = useForm<InsertBinMaterial>({
    resolver: zodResolver(insertBinMaterialSchema),
    defaultValues: {
      binName: binMaterial?.binName || '',
      materialName: binMaterial?.materialName || 'Corn',
      materialCode: binMaterial?.materialCode || '',
      hlActive: binMaterial?.hlActive || false,
      lockActive: binMaterial?.lockActive || false,
    }
  })

  const handleSubmit = (data: InsertBinMaterial) => {
    onSubmit(data)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="binName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Bin Name</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="e.g., 101" 
                    {...field}
                    className="bg-slate-800/50 border-slate-600 text-white placeholder:text-slate-400"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="materialCode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Material Code</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="e.g., 100215" 
                    {...field}
                    className="bg-slate-800/50 border-slate-600 text-white placeholder:text-slate-400"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="materialName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Material Name</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="bg-slate-800/50 border-slate-600 text-white">
                    <SelectValue placeholder="Select material" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {materialOptions.map((material) => (
                    <SelectItem key={material} value={material}>
                      {material}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="hlActive"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between rounded-lg border border-slate-600 p-4 bg-slate-800/30">
                <div className="space-y-0.5">
                  <FormLabel className="text-white">HL Active</FormLabel>
                  <FormDescription className="text-slate-400 text-sm">
                    Enable high level sensor
                  </FormDescription>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    className="data-[state=checked]:bg-cyan-600"
                  />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="lockActive"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between rounded-lg border border-slate-600 p-4 bg-slate-800/30">
                <div className="space-y-0.5">
                  <FormLabel className="text-white">Lock Active</FormLabel>
                  <FormDescription className="text-slate-400 text-sm">
                    Enable bin lock mechanism
                  </FormDescription>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    className="data-[state=checked]:bg-cyan-600"
                  />
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <Button 
            type="button" 
            variant="outline" 
            onClick={onCancel}
            disabled={isLoading}
            className="border-slate-600 text-slate-300 hover:bg-slate-800"
          >
            Cancel
          </Button>
          <Button 
            type="submit" 
            disabled={isLoading}
            className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700"
          >
            {isLoading ? 'Saving...' : binMaterial ? 'Update Bin Material' : 'Create Bin Material'}
          </Button>
        </div>
      </form>
    </Form>
  )
}