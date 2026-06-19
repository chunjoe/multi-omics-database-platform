export type Status = 'Completed' | 'Processing' | 'Pending'

export const summaryMetrics = [
  { label: 'Patients', value: 12486, display: '12,486', trend: '+8.2%', icon: 'patients', color: '#1261f3' },
  { label: 'Samples', value: 38912, display: '38,912', trend: '+6.4%', icon: 'samples', color: '#07a7a9' },
  { label: 'Genes', value: 24318, display: '24,318', trend: '+3.1%', icon: 'genes', color: '#7447e8' },
  { label: 'Variants', value: 1284662, display: '1,284,662', trend: '+10.7%', icon: 'variants', color: '#f28c28' },
  { label: 'Publications', value: 86420, display: '86,420', trend: '+5.3%', icon: 'publications', color: '#1261f3' },
  { label: 'AI Analysis Tasks', value: 3204, display: '3,204', trend: '+12.9%', icon: 'ai', color: '#07a7a9' },
]

export const diseaseDistribution = [
  { name: 'Lung Cancer', value: 28.6, color: '#1261f3' },
  { name: 'Breast Cancer', value: 17.9, color: '#08a8a8' },
  { name: 'Colorectal', value: 12.5, color: '#7651e8' },
  { name: 'Leukemia', value: 9.8, color: '#a66ae8' },
  { name: 'Glioblastoma', value: 6.7, color: '#ef6f46' },
  { name: 'Liver Cancer', value: 5.4, color: '#f4a01e' },
  { name: 'Other', value: 19.1, color: '#cbd5e1' },
]

export const omicsCoverage = [
  { name: 'WES', available: 74, partial: 18, unavailable: 8 },
  { name: 'RNA-seq', available: 88, partial: 8, unavailable: 4 },
  { name: 'CNV-seq', available: 78, partial: 14, unavailable: 8 },
  { name: 'Methylation', available: 70, partial: 22, unavailable: 8 },
  { name: 'Proteomics', available: 66, partial: 25, unavailable: 9 },
  { name: 'Metabolomics', available: 44, partial: 36, unavailable: 20 },
]

export const mutationFrequency = [
  { gene: 'TP53', value: 31.2 },
  { gene: 'TTN', value: 24.7 },
  { gene: 'MUC16', value: 16.3 },
  { gene: 'CSMD3', value: 9.8 },
  { gene: 'LRP1B', value: 8.1 },
  { gene: 'KRAS', value: 7.2 },
  { gene: 'EGFR', value: 5.6 },
  { gene: 'PIK3CA', value: 4.9 },
]

export const pathwayEnrichment = [
  { pathway: 'PI3K-AKT signaling', value: 22.6 },
  { pathway: 'Cell cycle', value: 18.4 },
  { pathway: 'p53 signaling', value: 15.7 },
  { pathway: 'Wnt signaling', value: 12.3 },
  { pathway: 'MAPK signaling', value: 10.1 },
  { pathway: 'DNA repair', value: 8.7 },
]

export const sampleTypeBreakdown = [
  { name: 'Tumor Tissue', value: 52.3, color: '#1261f3' },
  { name: 'Blood', value: 23.6, color: '#08a8a8' },
  { name: 'Normal Tissue', value: 12.8, color: '#7651e8' },
  { name: 'Plasma', value: 6.1, color: '#f59e0b' },
  { name: 'Other', value: 5.2, color: '#cbd5e1' },
]

export const patientSamples = [
  { patientId: 'PT-10293', sampleId: 'SMP-RNA-8821', disease: 'Lung Cancer', stage: 'Stage III', age: 62, sex: 'F', sampleType: 'Tumor Tissue', omics: 'RNA-seq, WES', platform: 'Illumina NovaSeq', status: 'Completed' as Status },
  { patientId: 'PT-18422', sampleId: 'SMP-WES-1293', disease: 'Breast Cancer', stage: 'Stage II', age: 48, sex: 'F', sampleType: 'Blood', omics: 'WES, Proteomics', platform: 'NovaSeq 6000', status: 'Processing' as Status },
  { patientId: 'PT-20481', sampleId: 'SMP-MET-5520', disease: 'Colorectal Cancer', stage: 'Stage IV', age: 71, sex: 'M', sampleType: 'Tumor Tissue', omics: 'WES, Metabolomics', platform: 'Thermo LC-MS', status: 'Completed' as Status },
  { patientId: 'PT-33109', sampleId: 'SMP-PROT-4210', disease: 'Ovarian Cancer', stage: 'Stage II', age: 55, sex: 'F', sampleType: 'Plasma', omics: 'Proteomics', platform: 'Orbitrap', status: 'Pending' as Status },
  { patientId: 'PT-41802', sampleId: 'SMP-RNA-6672', disease: 'Glioblastoma', stage: 'Grade IV', age: 44, sex: 'M', sampleType: 'Tumor Tissue', omics: 'RNA-seq, CNV-seq', platform: 'Illumina NovaSeq', status: 'Processing' as Status },
  { patientId: 'PT-52017', sampleId: 'SMP-WES-1904', disease: 'Liver Cancer', stage: 'Stage I', age: 59, sex: 'M', sampleType: 'Blood', omics: 'WES', platform: 'NovaSeq 6000', status: 'Pending' as Status },
]

export const geneVariants = [
  { gene: 'TP53', disease: 'Breast Cancer', variant: 'p.R175H', significance: 'Pathogenic', drug: 'Investigational', level: 'A', literature: 'PMID: 30500001' },
  { gene: 'EGFR', disease: 'Lung Cancer', variant: 'Exon 19 deletion', significance: 'Drug Response', drug: 'Osimertinib', level: 'A', literature: 'PMID: 31200002' },
  { gene: 'KRAS', disease: 'Colorectal Cancer', variant: 'G12D', significance: 'Resistance Marker', drug: 'Anti-EGFR resistance', level: 'B', literature: 'PMID: 29800003' },
  { gene: 'BRCA1', disease: 'Ovarian Cancer', variant: 'c.5266dupC', significance: 'Hereditary Risk', drug: 'PARP inhibitors', level: 'A', literature: 'PMID: 28700004' },
]

export const aiCitations = [
  { pmid: '31200002', journal: 'Journal of Clinical Oncology', year: 2021, type: 'Clinical Trial' },
  { pmid: '33000018', journal: 'Nature Medicine', year: 2022, type: 'Cohort Study' },
  { pmid: '34100077', journal: 'Lancet Oncology', year: 2023, type: 'Meta Analysis' },
]

export const auditLogs = [
  { user: 'researcher_01', action: '登入系統', module: 'Authentication', timestamp: '2026-06-20 09:42:11', status: 'Success' },
  { user: 'clinician_02', action: '檢視病患資料', module: 'Patient Explorer', timestamp: '2026-06-20 09:23:45', status: 'Success' },
  { user: 'analyst_03', action: '匯出報告 (PDF)', module: 'Report Generator', timestamp: '2026-06-20 09:11:08', status: 'Success' },
  { user: 'researcher_01', action: '查詢基因變異', module: 'Variant Explorer', timestamp: '2026-06-20 08:58:33', status: 'Success' },
  { user: 'system', action: '資料去識別化處理', module: 'Data Processing', timestamp: '2026-06-20 08:15:22', status: 'Completed' },
]

export const reportPreview = {
  patient: 'PT-10293',
  cohort: 'NSCLC-EGFR-024',
  biomarkers: [
    { name: 'EGFR', finding: 'Exon 19 deletion', relevance: 'High' },
    { name: 'TP53', finding: 'p.R273H', relevance: 'Moderate' },
    { name: 'MET', finding: 'Copy number stable', relevance: 'Low' },
  ],
  pathways: ['EGFR signaling activated', 'PI3K-AKT pathway enriched', 'DNA repair response moderate'],
  evidence: '42 curated studies · 8 clinical trials · 3 guideline references',
  interpretation: '分子特徵與 EGFR-TKI 治療反應相關，建議依突變亞型整合轉錄體路徑活化分數進行 cohort 比較。',
}
