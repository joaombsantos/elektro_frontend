type CategoriasProps = {
  imagem: string;
  text: string;
};

export default function Categorias({ imagem, text }: CategoriasProps) {
  return (
    <div className="inline-flex flex-col items-center justify-start gap-1">
      <img className="h-12 w-12 rounded-full" src={imagem} alt={text} />
      <div className="text-center text-sm font-normal text-zinc-800">
        {text}
      </div>
    </div>
  );
}