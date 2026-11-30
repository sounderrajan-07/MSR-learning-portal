export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: `${slug} | MSR Portal`, description: `Learn ${slug} step by step.` };
}
