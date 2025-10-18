
"use client";

import { useState } from "react";
import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Building } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const initialOrgData = {
  name: "City Hospital",
  description: "A leading healthcare provider in the metropolitan area, offering a wide range of medical services, from emergency care to specialized treatments. Our mission is to provide compassionate and high-quality healthcare to our community.",
  logoUrl: "https://picsum.photos/seed/org1/200/200"
};

export default function OrganizationProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [orgData, setOrgData] = useState(initialOrgData);
  const { toast } = useToast();

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setOrgData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveChanges = () => {
    setIsEditing(false);
    // In a real app, you would save this data to your backend (e.g., Firestore)
    toast({
      title: "Profile Updated",
      description: "Your organization's information has been saved.",
    });
  };

  return (
    <>
      <PageHeader
        title="Organization Profile"
        subtitle="Manage your organization's public information."
      >
        {isEditing ? (
          <Button onClick={handleSaveChanges}>Save Changes</Button>
        ) : (
          <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
        )}
      </PageHeader>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Building className="h-10 w-10 text-primary" />
            <div>
              {isEditing ? (
                <Input
                  name="name"
                  value={orgData.name}
                  onChange={handleInputChange}
                  className="text-2xl font-bold"
                />
              ) : (
                <CardTitle>{orgData.name}</CardTitle>
              )}
              <CardDescription>
                Update your organization's name and description.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <h3 className="font-semibold">Description</h3>
            {isEditing ? (
              <Textarea
                name="description"
                value={orgData.description}
                onChange={handleInputChange}
                rows={5}
                className="text-base"
              />
            ) : (
              <p className="text-muted-foreground">{orgData.description}</p>
            )}
          </div>
        </CardContent>
      </Card>
    </>
  );
}
