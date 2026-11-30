if (loading) return <DetailSkeleton />;
if (error || !item) return <ErrorBanner message={error || 'Item not found'} />;
