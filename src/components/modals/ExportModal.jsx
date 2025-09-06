import excel from '../../assets/dashboard/modals/excel-icon.webp';
import pdf from '../../assets/dashboard/modals/pdf-icon.webp';
import csv from '../../assets/dashboard/modals/csv-icon.webp';
import { useTranslation } from 'react-i18next';

const ExportModal = () => {
    const { t } = useTranslation()

    const content = [
        {
            id: 1,
            name: t('common.exportOptions.excel'),
            img: excel
        },
        {
            id: 2,
            name: t('common.exportOptions.pdf'),
            img: pdf
        },
        {
            id: 3,
            name: t('common.exportOptions.csv'),
            img: csv
        },
    ]
  return (
    <>
        {
            (
                <div className='w-[230px] p-3 h-[195px] bg-white shadow-[0px_4px_8px_0px_rgba(0,0,0,0.04)] rounded-3xl border border-button-border-ash transition-all absolute z-40 mt-1 flex flex-col gap-2.5'>
                    {
                        content.map((c) => (
                            <div key={c.id} className='hover:bg-modal-hover w-full rounded-xl h-[50px] py-4 px-5 flex justify-center items-center gap-3 cursor-pointer'>
                                <img width={24} height={24.15} src={c.img} alt={c.name} />
                                <p className='font-outfit font-normal text-[.875rem] leading-[17.64px] text-light-text'>{c.name}</p>
                            </div>
                        ))
                    }
                </div>
            )
        }
    </>
  )
}

export default ExportModal