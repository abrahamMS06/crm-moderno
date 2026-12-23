import { NextRequest, NextResponse } from 'next/server'
import { getServerSession, authOptions } from '@/lib/auth'
import { db } from '@/lib/db'

// GET: Obtener una tarea específica
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const { id } = await params

    const task = await db.task.findUnique({
      where: { id },
      include: {
        assignedTo: {
          select: { id: true, name: true, email: true },
        },
        createdBy: {
          select: { id: true, name: true, email: true },
        },
        client: {
          select: { id: true, name: true },
        },
      },
    })

    if (!task) {
      return NextResponse.json({ error: 'Tarea no encontrada' }, { status: 404 })
    }

    // Verificar que el usuario tenga acceso a la tarea
    if (
      task.createdById !== (session.user as any).id &&
      task.assignedToId !== (session.user as any).id
    ) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 403 })
    }

    return NextResponse.json(task)
  } catch (error) {
    console.error('Error al obtener tarea:', error)
    return NextResponse.json(
      { error: 'Error al obtener tarea' },
      { status: 500 }
    )
  }
}

// PUT: Actualizar una tarea
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const { id } = await params
    const { title, description, status, priority, dueDate, assignedToId, clientId } =
      await req.json()

    const existingTask = await db.task.findUnique({
      where: { id },
    })

    if (!existingTask) {
      return NextResponse.json({ error: 'Tarea no encontrada' }, { status: 404 })
    }

    // Verificar que el usuario tenga acceso a la tarea
    if (
      existingTask.createdById !== (session.user as any).id &&
      existingTask.assignedToId !== (session.user as any).id
    ) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 403 })
    }

    const task = await db.task.update({
      where: { id },
      data: {
        title,
        description,
        status,
        priority,
        dueDate: dueDate ? new Date(dueDate) : null,
        assignedToId,
        clientId,
      },
      include: {
        assignedTo: {
          select: { id: true, name: true, email: true },
        },
        createdBy: {
          select: { id: true, name: true, email: true },
        },
        client: {
          select: { id: true, name: true },
        },
      },
    })

    return NextResponse.json(task)
  } catch (error) {
    console.error('Error al actualizar tarea:', error)
    return NextResponse.json(
      { error: 'Error al actualizar tarea' },
      { status: 500 }
    )
  }
}

// DELETE: Eliminar una tarea
export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const { id } = await params

    const existingTask = await db.task.findUnique({
      where: { id },
    })

    if (!existingTask) {
      return NextResponse.json({ error: 'Tarea no encontrada' }, { status: 404 })
    }

    // Solo el creador puede eliminar la tarea
    if (existingTask.createdById !== (session.user as any).id) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 403 })
    }

    await db.task.delete({
      where: { id },
    })

    return NextResponse.json({ message: 'Tarea eliminada' })
  } catch (error) {
    console.error('Error al eliminar tarea:', error)
    return NextResponse.json(
      { error: 'Error al eliminar tarea' },
      { status: 500 }
    )
  }
}
