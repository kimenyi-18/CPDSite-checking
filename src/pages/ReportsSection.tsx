import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Eye, FileText, PlusCircle, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchReports, createReport, deleteReport } from '@/services/reportsService';
import PDFPreview from '@/components/PDFPreview';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import SectionTitle from '@/components/SectionTitle';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 300, damping: 24 },
  },
};

const ReportSection: React.FC = () => {
  const { t } = useLanguage();
  const queryClient = useQueryClient();
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [newReport, setNewReport] = useState({ title: '', content: '' });
  const [pdfPreview, setPdfPreview] = useState({ isOpen: false, fileUrl: '', fileName: '' });

  const { data: reports = [], isLoading, error } = useQuery({
    queryKey: ['reports'],
    queryFn: fetchReports,
  });

  const createMutation = useMutation({
    mutationFn: createReport,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
      toast.success(t('reports.success.added'));
      setDialogOpen(false);
      setNewReport({ title: '', content: '' });
    },
    onError: () => toast.error(t('reports.error.add')),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteReport,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reports'] });
      toast.success(t('reports.success.deleted'));
    },
    onError: () => toast.error(t('reports.error.delete')),
  });

  const handleAddReport = () => {
    if (!newReport.title.trim()) {
      toast.error(t('reports.error.title.required'));
      return;
    }
    const formData = new FormData();
    formData.append('title', newReport.title);
    formData.append('content', newReport.content);
    createMutation.mutate(formData);
  };

  const handleDelete = (id: string) => {
    if (window.confirm(t('reports.confirm.delete'))) {
      deleteMutation.mutate(id);
    }
  };

  const handlePreviewPDF = (fileUrl: string, fileName: string) => {
    setPdfPreview({ isOpen: true, fileUrl, fileName });
  };

  return (
    <section className="mb-12 container">
      <div className="flex items-center text-center align-middle justify-center  mb-4 p-3">
           <SectionTitle 
                  title={t('reports.title')} 
                  className="mb-16 text-center"
                />
   
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        {isLoading ? (
          <p>{t('reports.loading')}</p>
        ) : error ? (
          <p className="text-red-500">{t('reports.error.load')}</p>
        ) : reports.length === 0 ? (
          <p className="text-gray-500">{t('reports.empty')}</p>
        ) : (
          reports.map((report) => (
            <motion.div key={report._id} variants={itemVariants}>
              <Card className="w-64 h-80 flex flex-col">
                <CardHeader>
                  <CardTitle className="truncate overflow-hidden">{report.title}</CardTitle>
                  <CardDescription>
                    {new Date(report.createdAt).toLocaleDateString('fr-FR')}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-700 line-clamp-3 overflow-hidden text-ellipsis">{report.content}</p>
                  {report.fileUrl && (
                    <Button
                      variant="link"
                      size="sm"
                      className="mt-2 p-0 text-blue-600"
                      onClick={() => handlePreviewPDF(report.fileUrl!, report.fileName!)}
                    >
                      <Eye className="inline h-4 w-4 mr-1" />
                      {t('reports.preview')}
                    </Button>
                  )}
                </CardContent>
                <CardFooter className="justify-end">
                 
                </CardFooter>
              </Card>
            </motion.div>
          ))
        )}
      </motion.div>

      <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t('reports.add')}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <Input
              placeholder={t('reports.form.title')}
              value={newReport.title}
              onChange={(e) => setNewReport({ ...newReport, title: e.target.value })}
            />
            <Textarea
              placeholder={t('reports.form.content')}
              value={newReport.content}
              onChange={(e) => setNewReport({ ...newReport, content: e.target.value })}
            />
          </div>
          <DialogFooter className="mt-4">
            <Button onClick={handleAddReport}>{t('common.submit')}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {pdfPreview.isOpen && (
        <PDFPreview
          isOpen={pdfPreview.isOpen}
          fileUrl={pdfPreview.fileUrl}
          fileName={pdfPreview.fileName}
          onClose={() => setPdfPreview({ ...pdfPreview, isOpen: false })}
        />
      )}
    </section>
  );
};

export default ReportSection;
