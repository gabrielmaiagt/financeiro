'use client';

import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DateRange } from '@/app/page';

interface SummaryDateFilterProps {
    selectedRange: DateRange;
    onRangeChange: (range: DateRange) => void;
}

const SummaryDateFilter = ({ selectedRange, onRangeChange }: SummaryDateFilterProps) => {
    return (
        <Tabs value={selectedRange} onValueChange={(value) => onRangeChange(value as DateRange)}>
            <TabsList>
                <TabsTrigger value="today">Hoje</TabsTrigger>
                <TabsTrigger value="week">Semana</TabsTrigger>
                <TabsTrigger value="month">Mês</TabsTrigger>
                <TabsTrigger value="year">Ano</TabsTrigger>
                <TabsTrigger value="all">Total</TabsTrigger>
            </TabsList>
        </Tabs>
    )
}

export default SummaryDateFilter;
