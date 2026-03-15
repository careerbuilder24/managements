
'use client';

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Flag } from "lucide-react";
import type { Task } from "@/lib/types";

interface TaskListProps {
  tasks: Task[];
  groupTitle: string;
}

export function TaskList({ tasks, groupTitle }: TaskListProps) {
  const [view, setView] = useState<'list' | 'kanban' | 'calendar'>('list');

  const getPriorityStyles = (priority: string) => {
    switch (priority) {
      case "Urgent":
        return "bg-red-500 text-white border-red-500";
      case "High":
        return "bg-red-100 text-red-600 border-red-200";
      case "Medium":
        return "bg-orange-100 text-orange-600 border-orange-200";
      case "Low":
        return "bg-green-100 text-green-600 border-green-200";
      default:
        return "bg-gray-100 text-gray-600 border-gray-200";
    }
  };

  return (
    <div className="space-y-4">

      {/* SEARCH + TABS */}
      <div className="flex items-center justify-between">

        <div className="relative w-[260px]">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search table"
            className="pl-9 h-9 rounded-full"
          />
        </div>

        <div className="flex bg-muted rounded-full p-1">
          <Button
            size="sm"
            variant={view === "list" ? "secondary" : "ghost"}
            className="rounded-full"
            onClick={() => setView("list")}
          >
            List
          </Button>

          <Button
            size="sm"
            variant={view === "kanban" ? "secondary" : "ghost"}
            className="rounded-full"
            onClick={() => setView("kanban")}
          >
            Kanban
          </Button>

          <Button
            size="sm"
            variant={view === "calendar" ? "secondary" : "ghost"}
            className="rounded-full"
            onClick={() => setView("calendar")}
          >
            Calendar
          </Button>
        </div>

      </div>

      {/* GROUP CONTAINER */}
      <div className="bg-white border rounded-xl overflow-hidden">

        {/* Group Title */}
        <div className="flex items-center gap-3 px-5 py-4 border-b">
          <div className="w-3 h-3 bg-blue-500 rounded-sm" />
          <h3 className="font-semibold text-sm">{groupTitle}</h3>
        </div>

        {/* LIST VIEW */}
        {view === "list" && (
          <>
            <div className="grid grid-cols-[40px_1.5fr_1fr_1fr_120px] px-5 py-3 text-sm text-muted-foreground border-b bg-muted/30">
              <Checkbox />
              <span>Title</span>
              <span>Client name</span>
              <span>Priority</span>
              <span>Date</span>
            </div>

            {tasks.map((task) => (
              <div
                key={task.id}
                className="grid grid-cols-[40px_1.5fr_1fr_1fr_120px] items-center px-5 py-3 text-sm border-b last:border-none hover:bg-muted/40 transition"
              >
                <Checkbox />

                <span className="font-medium">
                  {task.title}
                </span>

                <span className="text-muted-foreground">
                  {task.clientName}
                </span>

                <Badge
                  variant="outline"
                  className={`flex items-center gap-1 w-fit ${getPriorityStyles(task.priority)}`}
                >
                  <Flag size={12} />
                  {task.priority}
                </Badge>

                <span className="text-muted-foreground">
                  {task.dueDate}
                </span>
              </div>
            ))}
          </>
        )}

        {/* KANBAN VIEW */}
        {/* {view === "kanban" && (
          <div className="grid grid-cols-3 gap-5 p-5">

            {["Backlog", "In progress", "Review"].map((column) => (
              <div key={column} className="bg-muted/30 rounded-xl p-4 space-y-4">

                <h4 className="font-semibold text-sm">
                  {column}
                </h4>

                <div className="bg-white border rounded-lg p-4 space-y-3">

                  <div className="flex items-start gap-2">
                    <Checkbox />
                    <p className="text-sm font-medium">
                      Call about proposal
                    </p>
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Client name : Tech Ltd.
                  </p>

                  <Badge className="bg-red-500 text-white">
                    Urgent
                  </Badge>

                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Due : 5 Nov</span>
                    <span>50%</span>
                  </div>

                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full w-[50%]" />
                  </div>

                </div>

              </div>
            ))}

          </div>
        )} */}
        {/* KANBAN VIEW */}
        {view === "kanban" && (
          <div className="grid grid-cols-3 gap-6 p-6 bg-muted/20">

            {[
              { title: "Backlog", color: "bg-gray-400" },
              { title: "In progress", color: "bg-blue-500" },
              { title: "Review", color: "bg-purple-500" },
            ].map((column) => (
              <div
                key={column.title}
                className="bg-muted/40 rounded-xl p-4 space-y-4"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-2.5 h-2.5 rounded-full ${column.color}`} />
                    <span className="text-sm font-medium">
                      {column.title}
                    </span>
                  </div>

                  <span className="text-muted-foreground cursor-pointer">
                    ⋮
                  </span>
                </div>

                {/* Card */}
                <div className="bg-white rounded-xl border p-4 space-y-3 shadow-sm">

                  {/* Title */}
                  <div className="flex items-start gap-2">
                    <Checkbox />
                    <p className="text-sm font-medium">
                      Call about proposal
                    </p>
                  </div>

                  {/* Client */}
                  <p className="text-xs text-muted-foreground">
                    Client name : Tech Ltd.
                  </p>

                  {/* Priority */}
                  <Badge className="bg-red-500 text-white flex items-center gap-1 w-fit">
                    <Flag size={12} />
                    Urgent
                  </Badge>

                  {/* Avatars + Due */}
                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2">
                      <img
                        src="https://i.pravatar.cc/30?img=1"
                        className="w-6 h-6 rounded-full border"
                      />
                      <img
                        src="https://i.pravatar.cc/30?img=2"
                        className="w-6 h-6 rounded-full border"
                      />
                      <img
                        src="https://i.pravatar.cc/30?img=3"
                        className="w-6 h-6 rounded-full border"
                      />
                    </div>

                    <span className="text-xs text-muted-foreground">
                      Due : 5 Nov
                    </span>
                  </div>

                  {/* Progress label */}
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Project completion :</span>
                    <span>50%</span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full w-[50%]" />
                  </div>

                </div>

              </div>
            ))}

          </div>
        )}

        {/* CALENDAR VIEW */}
        {view === "calendar" && (
          <div className="p-10 text-center text-muted-foreground">
            Calendar View
          </div>
        )}

      </div>
    </div>
  );
}