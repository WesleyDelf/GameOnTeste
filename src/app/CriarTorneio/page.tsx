export default function CriarTorneioPage() {
  return (
    <main className="flex-grow flex justify-center items-start px-6 py-10 bg-gray-800 min-h-screen">
      <div className="w-full max-w-2xl bg-[#141422] p-8 rounded-2xl shadow-lg border border-[#2a2a3d]">

        <form className="space-y-6">
          
          {/* Nome */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-300">
              Nome do torneio
            </label>
            <input
              type="text"
              className="w-full bg-[#1f232b] rounded-md p-3 text-gray-100 focus:ring-2 focus:ring-[#a56bff]"
            />
          </div>

          {/* Descrição */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-300">
              Descrição
            </label>
            <textarea
              rows={3}
              className="w-full bg-[#1f232b] rounded-md p-3 text-gray-100 focus:ring-2 focus:ring-[#a56bff]"
            />
          </div>

          {/* Jogo */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-300">
              Jogo
            </label>
            <input
              type="text"
              className="w-full bg-[#1f232b] rounded-md p-3 text-gray-100 focus:ring-2 focus:ring-[#a56bff]"
            />
          </div>

          {/* Datas */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-300">
                Data de Início
              </label>
              <input
                type="date"
                className="w-full bg-[#1f232b] rounded-md p-3 text-gray-100 focus:ring-2 focus:ring-[#a56bff]"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-300">
                Data de Encerramento
              </label>
              <input
                type="date"
                className="w-full bg-[#1f232b] rounded-md p-3 text-gray-100 focus:ring-2 focus:ring-[#a56bff]"
              />
            </div>
          </div>

          {/* Formato e quantidade */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 text-sm font-medium text-gray-300">
                Formato
              </label>
              <input
                type="text"
                className="w-full bg-[#1f232b] rounded-md p-3 text-gray-100 focus:ring-2 focus:ring-[#a56bff]"
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-gray-300">
                Máx. de Equipes/Jogadores
              </label>
              <input
                type="number"
                className="w-full bg-[#1f232b] rounded-md p-3 text-gray-100 focus:ring-2 focus:ring-[#a56bff]"
              />
            </div>
          </div>

          {/* Regras */}
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-300">
              Regras Detalhadas
            </label>
            <textarea
              rows={4}
              className="w-full bg-[#1f232b] rounded-md p-3 text-gray-100 focus:ring-2 focus:ring-[#a56bff]"
            />
          </div>

          {/* Botão */}
          <div className="pt-6 text-right">
            <button
              type="submit"
              className="bg-[#a56bff] hover:bg-[#8e52f5] transition-colors px-6 py-2 rounded-lg font-semibold"
            >
              Criar Torneio
            </button>
          </div>

        </form>
      </div>
    </main>
  );
}
