import Container from "@/components/ui/container";

export default function Footer() {
  return (
    <footer className="mt-16 py-10 text-center text-xs text-neutral-500 border-t border-neutral-200">
      <Container>
        © {new Date().getFullYear()} MK Bhavyasree — Portfolio
      </Container>
    </footer>
  );
}
