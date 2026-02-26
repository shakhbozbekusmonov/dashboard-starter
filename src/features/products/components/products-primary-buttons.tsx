import { Link } from '@tanstack/react-router'
import { Plus, Upload } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ProductsPrimaryButtons() {
  return (
    <div className='flex gap-2'>
      <Button variant='outline' size='sm'>
        <Upload className='mr-2 h-4 w-4' /> Import
      </Button>
      <Button asChild size='sm'>
        <Link to='/products/new'>
          <Plus className='mr-2 h-4 w-4' /> Add Product
        </Link>
      </Button>
    </div>
  )
}
