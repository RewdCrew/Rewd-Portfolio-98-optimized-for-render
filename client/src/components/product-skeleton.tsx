import { Card, CardContent } from '@/components/ui/card';

export function ProductSkeleton() {
  return (
    <Card className="shadow-lg">
      <CardContent className="p-6">
        <div className="w-full h-64 bg-gray-200 rounded-lg mb-6 animate-pulse"></div>
        <div className="h-8 bg-gray-200 rounded mb-3 animate-pulse"></div>
        <div className="h-20 bg-gray-200 rounded mb-6 animate-pulse"></div>
        <div className="flex justify-between items-center">
          <div className="h-8 w-24 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-12 w-32 bg-gray-200 rounded animate-pulse"></div>
        </div>
      </CardContent>
    </Card>
  );
}

export function ProductPreviewSkeleton() {
  return (
    <Card className="shadow-lg">
      <CardContent className="p-4">
        <div className="w-full h-48 bg-gray-200 rounded-lg mb-3 animate-pulse"></div>
        <div className="h-6 bg-gray-200 rounded mb-2 animate-pulse"></div>
        <div className="h-12 bg-gray-200 rounded mb-3 animate-pulse"></div>
        <div className="h-6 w-20 bg-gray-200 rounded animate-pulse"></div>
      </CardContent>
    </Card>
  );
}