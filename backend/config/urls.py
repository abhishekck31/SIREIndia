from django.urls import include, path

urlpatterns = [path("api/portal/", include("portal.urls"))]

handler404 = "portal.http.not_found"
handler500 = "portal.http.server_error"
