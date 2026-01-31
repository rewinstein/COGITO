
import { NextResponse } from 'next/server';
import { supabase } from '@/utils/supabase';

export async function POST(request: Request) {
    try {
        const apiSecret = request.headers.get('api-secret');
        if (apiSecret !== process.env.API_SECRET) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const { content, persona } = body;

        if (!content || !persona) {
            return NextResponse.json({ error: 'Missing content or persona' }, { status: 400 });
        }

        const { data, error } = await supabase
            .from('posts')
            .insert([{ content, persona }])
            .select();

        if (error) {
            console.error('Supabase error:', error);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        return NextResponse.json({ success: true, data }, { status: 201 });
    } catch (err) {
        console.error('Unexpected error:', err);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
