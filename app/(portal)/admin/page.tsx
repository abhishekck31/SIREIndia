import { PageRoot } from "@/components/ui/layout-primitives";
import { AuthCard } from "@/components/portal/AuthCard";
import { LoginForm } from "@/components/portal/LoginForm";

export default function AdminLoginPage() {
    return (
        <PageRoot>
            <AuthCard admin title="Admin" accent="Login." text="For the owner and office staff only.">
                <LoginForm role="admin" home="/admin/requests" />
            </AuthCard>
        </PageRoot>
    );
}
