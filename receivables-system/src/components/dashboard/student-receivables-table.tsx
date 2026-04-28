"use client";

import * as React from "react";
import {
  Search,
  Filter,
  Download,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn, formatCurrency } from "@/lib/utils";
import {
  type ReceivableStatus,
  type StudentReceivable,
} from "@/lib/mock-data";

const statusVariant: Record<
  ReceivableStatus,
  "success" | "secondary" | "warning" | "destructive"
> = {
  Paid: "success",
  Current: "secondary",
  "Due Soon": "warning",
  Overdue: "destructive",
};

const statusDot: Record<ReceivableStatus, string> = {
  Paid: "bg-success",
  Current: "bg-muted-foreground",
  "Due Soon": "bg-warning",
  Overdue: "bg-destructive",
};

interface StudentReceivablesTableProps {
  students: StudentReceivable[];
}

export function StudentReceivablesTable({
  students,
}: StudentReceivablesTableProps) {
  const [query, setQuery] = React.useState("");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return students;
    return students.filter(
      (s) =>
        s.studentName.toLowerCase().includes(q) ||
        s.parentCode.toLowerCase().includes(q)
    );
  }, [students, query]);

  return (
    <Card>
      <CardHeader className="flex flex-col gap-4 border-b sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <CardTitle className="text-base">Student Receivables</CardTitle>
          <CardDescription>
            Live snapshot of contracts, collections, and overdue balances.
          </CardDescription>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search student name or parent code…"
              className="pl-9"
              aria-label="Search students"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="h-4 w-4" />
              Filters
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-muted/40">
              <TableHead className="pl-6">Enroll No</TableHead>
              <TableHead>Student Name</TableHead>
              <TableHead>Grade</TableHead>
              <TableHead>Parent Code</TableHead>
              <TableHead className="text-right">Total Contract</TableHead>
              <TableHead className="text-right">Overdue Balance</TableHead>
              <TableHead className="pr-6">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={7}
                  className="h-32 text-center text-sm text-muted-foreground"
                >
                  No students match your search.
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((student) => (
                <TableRow key={student.enrollNo}>
                  <TableCell className="pl-6 font-mono text-xs text-muted-foreground">
                    {student.enrollNo}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                        {getInitials(student.studentName)}
                      </div>
                      <div className="flex flex-col leading-tight">
                        <span className="text-sm font-medium text-foreground">
                          {student.studentName}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {student.grade}
                        </span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">{student.grade}</span>
                  </TableCell>
                  <TableCell>
                    <span className="font-mono text-xs text-muted-foreground">
                      {student.parentCode}
                    </span>
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    {formatCurrency(student.totalContract)}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">
                    <span
                      className={cn(
                        student.overdueBalance > 0
                          ? "font-semibold text-destructive"
                          : "text-muted-foreground"
                      )}
                    >
                      {formatCurrency(student.overdueBalance)}
                    </span>
                  </TableCell>
                  <TableCell className="pr-6">
                    <Badge
                      variant={statusVariant[student.status]}
                      className="gap-1.5 font-medium"
                    >
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full",
                          statusDot[student.status]
                        )}
                      />
                      {student.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>

      <div className="flex items-center justify-between border-t px-6 py-3 text-xs text-muted-foreground">
        <span>
          Showing <span className="font-medium text-foreground">{filtered.length}</span>{" "}
          of <span className="font-medium text-foreground">{students.length}</span>{" "}
          students
        </span>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled className="gap-1">
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
          <Button variant="outline" size="sm" disabled className="gap-1">
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}

function getInitials(name: string): string {
  const parts = name.split(" ").filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
