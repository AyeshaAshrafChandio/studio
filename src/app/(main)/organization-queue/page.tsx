
"use client";

import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Bell, UserCheck } from "lucide-react";

// Mock data representing the queue from an organization's perspective
const queueData = {
  organizationName: "City Hospital",
  nowServing: { token: 88, userName: "Alice" },
  upNext: [
    { token: 89, userName: "Bob" },
    { token: 90, userName: "Charlie" },
    { token: 91, userName: "David" },
    { token: 92, userName: "Eve" },
    { token: 93, userName: "Frank" },
  ],
  waiting: [
    { token: 94, userName: "Grace" },
    { token: 95, userName: "Heidi" },
    { token: 96, userName: "Ivan" },
  ],
};

export default function OrganizationQueuePage() {

  const handleNextCustomer = () => {
    // This will later be implemented to update Firestore
    console.log("Calling next customer");
  };

  const handleNotifyUpcoming = () => {
     // This will later be implemented to send notifications
    console.log("Notifying upcoming customers");
  };

  return (
    <>
      <PageHeader
        title={`${queueData.organizationName} - Queue Control`}
        subtitle="Manage your customer queue in real-time."
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Main Control Panel */}
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Queue Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Now Serving */}
              <div className="p-6 rounded-lg bg-primary/10 border-2 border-primary">
                <p className="text-sm text-primary font-semibold mb-2">
                  Now Serving
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-4xl font-bold text-primary">
                      {queueData.nowServing.token}
                    </p>
                    <p className="text-muted-foreground">{queueData.nowServing.userName}</p>
                  </div>
                  <Button size="lg" onClick={handleNextCustomer}>
                    <UserCheck className="mr-2 h-5 w-5" /> Next Customer
                  </Button>
                </div>
              </div>

              {/* Up Next List */}
              <div>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold">Up Next</h3>
                    <Button variant="outline" size="sm" onClick={handleNotifyUpcoming}>
                        <Bell className="mr-2 h-4 w-4"/> Notify Top 5
                    </Button>
                </div>
                
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="w-[100px]">Token</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead className="text-right">Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {queueData.upNext.map((user, index) => (
                        <TableRow key={user.token}>
                          <TableCell className="font-bold">{user.token}</TableCell>
                          <TableCell>{user.userName}</TableCell>
                          <TableCell className="text-right">
                            <Badge variant={index === 0 ? "secondary" : "outline"}>
                              {index === 0 ? "Next in line" : "Waiting"}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Full Waiting List */}
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Full Queue</CardTitle>
              <CardDescription>
                {queueData.waiting.length} more people waiting.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {queueData.waiting.map(user => (
                    <div key={user.token} className="flex justify-between items-center p-3 bg-muted rounded-md">
                        <p className="font-medium">{user.userName}</p>
                        <p className="font-mono text-muted-foreground">{user.token}</p>
                    </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
