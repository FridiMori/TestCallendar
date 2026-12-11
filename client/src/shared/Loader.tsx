export function Loader({ text = 'Загрузка…' }: { text?: string }) {
  return <span className="loader" role="status"><i aria-hidden="true" />{text}</span>;
}
