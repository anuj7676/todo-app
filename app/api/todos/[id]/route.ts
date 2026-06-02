import { supabase } from '@/lib/supabase'
import { NextResponse } from 'next/server'

type Props = {
  params: Promise<{ id: string }>
}

export async function PATCH(request: Request, { params }: Props) {
  const { id } = await params
  const { is_complete } = await request.json()
  const { data, error } = await supabase
    .from('todos')
    .update({ is_complete })
    .eq('id', id)
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
  return NextResponse.json(data)
}

export async function DELETE(request: Request, { params }: Props) {
  const { id } = await params
  const { error } = await supabase.from('todos').delete().eq('id', id)
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
  return NextResponse.json({ message: 'Deleted Succesfully' })
}
