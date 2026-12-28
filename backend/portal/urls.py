from django.urls import path

from . import views

urlpatterns = [
    path("me", views.me),
    path("login", views.log_in),
    path("logout", views.log_out),
    path("password", views.change_password),
    path("requests", views.request_account),
    path("proofs/<int:proof_id>/image", views.proof_image),
    # Customer
    path("dashboard", views.dashboard),
    path("pay/<int:instalment_id>", views.pay),
    path("bank", views.save_own_bank),
    path("another-plan", views.request_another_plan),
    # Admin
    path("admin/requests", views.admin_requests),
    path("admin/requests/<int:request_id>/approve", views.approve_request),
    path("admin/requests/<int:request_id>/reject", views.reject_request),
    path("admin/payments", views.admin_payments),
    path("admin/payments/<int:proof_id>", views.admin_payment),
    path("admin/payments/<int:proof_id>/accept", views.accept_payment),
    path("admin/payments/<int:proof_id>/reject", views.reject_payment),
    path("admin/payments/<int:proof_id>/undo", views.undo_payment),
    path("admin/customers", views.admin_customers),
    path("admin/customers/<str:login_id>", views.admin_customer),
    path("admin/customers/<str:login_id>/bank", views.save_customer_bank),
    path("admin/customers/<str:login_id>/password", views.reset_customer_password),
    path("admin/payouts", views.admin_payouts),
    path("admin/payouts/<int:payout_id>/paid", views.payout_paid),
    path("admin/payouts/<int:payout_id>/undo", views.undo_payout),
]
