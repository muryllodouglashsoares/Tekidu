import { View, Text, StyleSheet, Svg, G, Path, Circle, Rect } from "@react-pdf/renderer";
import { pdfColors } from "@/components/pdf/boletimPdfTheme";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    borderRadius: 6,
    overflow: "hidden",
    marginBottom: 16,
  },
  markWrap: {
    width: 64,
    backgroundColor: pdfColors.paper,
    alignItems: "center",
    justifyContent: "center",
  },
  body: {
    flex: 1,
    backgroundColor: pdfColors.brand900,
    paddingVertical: 14,
    paddingHorizontal: 16,
    justifyContent: "center",
  },
  brand: {
    fontSize: 20,
    fontFamily: "Helvetica-Bold",
    color: pdfColors.surface,
    letterSpacing: 1.5,
  },
  subtitle: {
    marginTop: 3,
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: pdfColors.ink200,
    letterSpacing: 2,
    textTransform: "uppercase",
  },
});

/**
 * Cabeçalho institucional: reproduz a logo oficial
 * (`components/ui/BrandMark.tsx`, a mesma arte de `public/favicon.svg`)
 * com as primitivas de SVG do `@react-pdf/renderer` — tile azul com a
 * casinha branca —, sem depender de um arquivo de imagem externo, que
 * poderia falhar ao carregar. O viewBox é 24×24 (512 ÷ ~21,33): o tile
 * tem raio 6 e o glifo (grade 24×24 do ícone original) fica em
 * translate(4.5) scale(0,625), igual ao favicon.
 */
export function BoletimPDFHeader({ title }: { title: string }) {
  return (
    <View style={styles.container}>
      <View style={styles.markWrap}>
        <Svg width={32} height={32} viewBox="0 0 24 24">
          <Rect x={0} y={0} width={24} height={24} rx={6} fill="#3B5FCF" />
          <G transform="translate(4.5 4.5) scale(0.625)">
            <Path d="M14 22v-4a2 2 0 1 0-4 0v4" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <Path d="m18 10 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.382a1 1 0 0 1 .553-.894L6 10" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <Path d="M18 5v17" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <Path d="m4 6 7.106-3.553a2 2 0 0 1 1.788 0L20 6" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <Path d="M6 5v17" stroke="#FFFFFF" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <Circle cx={12} cy={9} r={2} stroke="#FFFFFF" strokeWidth={2} fill="none" />
          </G>
        </Svg>
      </View>
      <View style={styles.body}>
        <Text style={styles.brand}>TEKIDU</Text>
        <Text style={styles.subtitle}>{title}</Text>
      </View>
    </View>
  );
}
