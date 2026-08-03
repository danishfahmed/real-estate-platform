import { NextResponse } from 'next/server';
import { prisma } from '../../lib/prisma';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const purpose = formData.get('purpose') as string;
    const category = formData.get('category') as string;
    const subType = formData.get('subType') as string;
    const city = formData.get('city') as string;
    const location = formData.get('location') as string;
    const areaSize = parseFloat(formData.get('areaSize') as string);
    const areaUnit = formData.get('areaUnit') as string;
    const price = parseFloat(formData.get('price') as string);
    const bedrooms = formData.get('bedrooms') ? parseInt(formData.get('bedrooms') as string) : null;
    const bathrooms = formData.get('bathrooms') ? parseInt(formData.get('bathrooms') as string) : null;
    const title = formData.get('title') as string;
    const description = formData.get('description') as string;

    const files = formData.getAll('images') as File[];
    const uploadedPaths: string[] = [];

    if (files.length > 0) {
      const uploadDir = path.join(process.cwd(), 'public', 'uploads');
      await mkdir(uploadDir, { recursive: true });

      for (const file of files) {
        if (file.size > 0 && typeof file.arrayBuffer === 'function') {
          const bytes = await file.arrayBuffer();
          const buffer = Buffer.from(bytes);
          const filename = `${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
          await writeFile(path.join(uploadDir, filename), buffer);
          uploadedPaths.push(`/uploads/${filename}`);
        }
      }
    }

    const newProperty = await prisma.property.create({
      data: {
        purpose,
        category,
        subType,
        city,
        location,
        areaSize,
        areaUnit,
        price,
        bedrooms,
        bathrooms,
        title,
        description,
        images: JSON.stringify(uploadedPaths),
      },
    });

    return NextResponse.json({ success: true, property: newProperty });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}