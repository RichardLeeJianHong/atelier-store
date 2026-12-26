import {
  AccessoriesRail,
  CategoryGrid,
  EditorialDiptych,
  FeatureSplit,
  Hero,
  NewArrivals,
  ServicesStrip,
} from "@/components/home/home-sections";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <CategoryGrid />
      <NewArrivals />
      <EditorialDiptych />
      <AccessoriesRail />
      <FeatureSplit />
      <ServicesStrip />
    </main>
  );
}
