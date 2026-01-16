import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import Papa from "papaparse";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { inventoryStorage } from "@/lib/localStorage";
import { invalidateProductQueries } from "@/hooks/use-shop";
import { Upload, FileSpreadsheet, Check, AlertCircle, Download, Trash2 } from "lucide-react";
import { motion } from "framer-motion";

interface CSVRow {
  outlet_id: string;
  product_id: string;
  size: string;
  stock_qty: string;
  last_updated?: string;
}

interface ParsedRow {
  outletId: string;
  productId: string;
  size: string;
  quantity: number;
  isValid: boolean;
  error?: string;
}

export default function InventoryUpdate() {
  const [parsedData, setParsedData] = useState<ParsedRow[]>([]);
  const [fileName, setFileName] = useState<string>("");
  const [isApplying, setIsApplying] = useState(false);
  const { toast } = useToast();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setFileName(file.name);

    Papa.parse<CSVRow>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const parsed: ParsedRow[] = results.data.map((row) => {
          const outletId = row.outlet_id?.trim() || "";
          const productId = row.product_id?.trim() || "";
          const size = row.size?.trim() || "";
          const quantity = parseInt(row.stock_qty || "0", 10);

          let isValid = true;
          let error: string | undefined;

          if (!outletId) {
            isValid = false;
            error = "outlet_id 누락";
          } else if (!productId) {
            isValid = false;
            error = "product_id 누락";
          } else if (!size) {
            isValid = false;
            error = "size 누락";
          } else if (isNaN(quantity) || quantity < 0) {
            isValid = false;
            error = "유효하지 않은 재고 수량";
          }

          return { outletId, productId, size, quantity, isValid, error };
        });

        setParsedData(parsed);
      },
      error: (error) => {
        toast({
          title: "파싱 오류",
          description: error.message,
          variant: "destructive",
        });
      },
    });
  }, [toast]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "text/csv": [".csv"],
    },
    maxFiles: 1,
  });

  const handleApply = () => {
    setIsApplying(true);

    const validRows = parsedData.filter((row) => row.isValid);
    
    validRows.forEach((row) => {
      inventoryStorage.updateItem(row.outletId, row.productId, row.size, {
        quantity: row.quantity,
        updatedAt: new Date().toISOString(),
      });
    });

    setTimeout(() => {
      setIsApplying(false);
      invalidateProductQueries();
      toast({
        title: "재고 업데이트 완료",
        description: `${validRows.length}개 항목이 성공적으로 반영되었습니다.`,
      });
    }, 500);
  };

  const handleClear = () => {
    setParsedData([]);
    setFileName("");
  };

  const handleClearAll = () => {
    inventoryStorage.clear();
    invalidateProductQueries();
    toast({
      title: "초기화 완료",
      description: "모든 재고 업데이트가 초기화되었습니다.",
    });
  };

  const downloadSample = () => {
    const sampleCSV = `outlet_id,product_id,size,stock_qty,last_updated
2001_BUNDANG,SKU00146,240,5,2026-01-16
SS_YEOJU,SKU00138,M,3,2026-01-16
LOTTE_GWANGMYEONG,SKU00104,L,0,2026-01-16`;
    
    const blob = new Blob([sampleCSV], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "inventory_sample.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const validCount = parsedData.filter((r) => r.isValid).length;
  const invalidCount = parsedData.length - validCount;

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-display font-bold mb-2">재고 업데이트</h1>
          <p className="text-muted-foreground mb-6">
            CSV 파일을 업로드하여 매장 재고를 업데이트하세요.
          </p>

          <div className="flex gap-4 mb-6 flex-wrap">
            <Button variant="outline" onClick={downloadSample} data-testid="button-download-sample">
              <Download className="w-4 h-4 mr-2" />
              샘플 CSV 다운로드
            </Button>
            <Button variant="outline" onClick={handleClearAll} data-testid="button-clear-all">
              <Trash2 className="w-4 h-4 mr-2" />
              모든 업데이트 초기화
            </Button>
          </div>

          <Card className="p-6 mb-6">
            <div
              {...getRootProps()}
              className={`
                border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors
                ${isDragActive ? "border-primary bg-primary/5" : "border-muted-foreground/30 hover:border-primary/50"}
              `}
              data-testid="dropzone"
            >
              <input {...getInputProps()} data-testid="input-file" />
              <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              {isDragActive ? (
                <p className="text-primary font-medium">파일을 여기에 놓으세요</p>
              ) : (
                <>
                  <p className="font-medium mb-2">CSV 파일을 드래그하거나 클릭하여 업로드</p>
                  <p className="text-sm text-muted-foreground">
                    필수 컬럼: outlet_id, product_id, size, stock_qty
                  </p>
                </>
              )}
            </div>
          </Card>

          {parsedData.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
                  <div className="flex items-center gap-3">
                    <FileSpreadsheet className="w-5 h-5 text-accent" />
                    <span className="font-medium">{fileName}</span>
                    <Badge variant="secondary">{parsedData.length}행</Badge>
                    {validCount > 0 && (
                      <Badge variant="default" className="bg-green-600">
                        <Check className="w-3 h-3 mr-1" />
                        {validCount} 유효
                      </Badge>
                    )}
                    {invalidCount > 0 && (
                      <Badge variant="destructive">
                        <AlertCircle className="w-3 h-3 mr-1" />
                        {invalidCount} 오류
                      </Badge>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={handleClear} data-testid="button-clear">
                      취소
                    </Button>
                    <Button 
                      onClick={handleApply} 
                      disabled={validCount === 0 || isApplying}
                      data-testid="button-apply"
                    >
                      {isApplying ? "적용 중..." : "적용하기"}
                    </Button>
                  </div>
                </div>

                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>상태</TableHead>
                        <TableHead>아울렛 ID</TableHead>
                        <TableHead>상품 ID</TableHead>
                        <TableHead>사이즈</TableHead>
                        <TableHead>재고</TableHead>
                        <TableHead>오류</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {parsedData.slice(0, 20).map((row, idx) => (
                        <TableRow key={idx} className={row.isValid ? "" : "bg-destructive/10"}>
                          <TableCell>
                            {row.isValid ? (
                              <Check className="w-4 h-4 text-green-600" />
                            ) : (
                              <AlertCircle className="w-4 h-4 text-destructive" />
                            )}
                          </TableCell>
                          <TableCell className="font-mono text-sm">{row.outletId}</TableCell>
                          <TableCell className="font-mono text-sm">{row.productId}</TableCell>
                          <TableCell>{row.size}</TableCell>
                          <TableCell>
                            {row.quantity === 0 ? (
                              <Badge variant="destructive">품절</Badge>
                            ) : (
                              row.quantity
                            )}
                          </TableCell>
                          <TableCell className="text-destructive text-sm">{row.error}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  {parsedData.length > 20 && (
                    <div className="p-4 text-center text-sm text-muted-foreground bg-muted/50">
                      ... 외 {parsedData.length - 20}개 행
                    </div>
                  )}
                </div>
              </Card>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
