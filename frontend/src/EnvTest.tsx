export default function EnvTest() {
  return (
    <div>
      <div>API Key: {import.meta.env.VITE_GEMINI_API_KEY}</div>
      <div>Test: {import.meta.env.VITE_TEST}</div>
    </div>
  );
}
