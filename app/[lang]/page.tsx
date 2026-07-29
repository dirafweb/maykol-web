import { Landing } from "@/components/sections/landing";

// SSG: la página es estática. La IA solo corre por acción del usuario.
export const revalidate = 3600;

export default function HomePage() {
  return <Landing />;
}
