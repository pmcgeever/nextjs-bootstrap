import {getEnv} from '@/lib/env';

export default function AboutPage() {
  const {creator} = getEnv();
  return (
    <main className="flex flex-col items-center justify-center min-h-screen">
      <div className="text-center text-lg font-medium">
        Project created by{' '}
        <a href={creator} className="text-blue-600 underline">
          {creator}
        </a>
      </div>
    </main>
  );
}
