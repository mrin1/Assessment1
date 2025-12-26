import { useState } from "react";

type Matrix = number[][];

function MatrixCalculator() {
  const [rowCount, setRowCount] = useState<number>(0);
  const [colCount, setColCount] = useState<number>(0);

  const [sumMatrix, setSumMatrix] = useState<Matrix>([]);
  const [mulMatrix, setMulMatrix] = useState<Matrix>([]);
  const [finalMatrix, setFinalMatrix] = useState<Matrix>([]);

  const handleGenerate = () => {
    const sum: Matrix = [];
    const multiply: Matrix = [];

    for (let row = 0; row < rowCount; row++) {
      sum[row] = [];
      multiply[row] = [];

      for (let col = 0; col < colCount; col++) {
        sum[row][col] = row + col;
        multiply[row][col] = row * col;
      }
    }

    setSumMatrix(sum);
    setMulMatrix(multiply);
    setFinalMatrix([]);
  };

  const handleAdd = () => {
    const added = sumMatrix.map((row, r) =>
      row.map((value, c) => value + mulMatrix[r][c])
    );

    setFinalMatrix(added);
  };

  return (
    <>
      <main className="min-h-screen bg-slate-100 p-6">
        <section className="max-w-5xl mx-auto bg-white p-6">
          <h1 className="text-2xl font-bold text-center mb-6">
            Matrix Calculator
          </h1>

          <div className="flex flex-col sm:flex-row gap-4 mb-5">
            <input
              type="number"
              min={1}
              placeholder="Enter rows"
              className="w-full border rounded px-3 py-2"
              onChange={(e) => setRowCount(Number(e.target.value))}
            />

            <input
              type="number"
              min={1}
              placeholder="Enter columns"
              className="w-full border rounded px-3 py-2"
              onChange={(e) => setColCount(Number(e.target.value))}
            />
          </div>

          <div className="flex gap-4 mb-6">
            <button
              onClick={handleGenerate}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded"
            >
              Generate
            </button>

            {sumMatrix.length > 0 && (
              <button
                onClick={handleAdd}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded"
              >
                Add Matrix
              </button>
            )}
          </div>

          {sumMatrix.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <p className="font-semibold text-center mb-2">
                  Matrix A (Row + Column Index)
                </p>

                <table className="w-full border">
                  <tbody>
                    {sumMatrix.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) => (
                          <td key={c} className="border px-3 py-2 text-center">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div>
                <p className="font-semibold text-center mb-2">
                  Matrix B (Row x Column Index)
                </p>

                <table className="w-full border">
                  <tbody>
                    {mulMatrix.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) => (
                          <td key={c} className="border px-3 py-2 text-center">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {finalMatrix.length > 0 && (
            <div className="mt-8">
              <p className="font-semibold text-center mb-2">Matrix C (A + B)</p>

              <table className="mx-auto border">
                <tbody>
                  {finalMatrix.map((row, r) => (
                    <tr key={r}>
                      {row.map((cell, c) => (
                        <td key={c} className="border px-3 py-2 text-center">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </>
  );
}

export default MatrixCalculator;
