from django.urls import path
from .views import EmployeeList, GalleryList, ProvostView,NoticeListPublic,NoticeDetailPublic

urlpatterns = [
#    path("warden/notices/", NoticeCreate.as_view()),  # only warden
    # path("warden/notices/<int:pk>/", NoticeDelete.as_view()), # only warden
    path("employees/", EmployeeList.as_view()),
    path("provost/", ProvostView.as_view()),
    path("gallery/", GalleryList.as_view()),
    
    path("notices/", NoticeListPublic.as_view(), name="public-notices"),
    path("notices/<int:pk>/", NoticeDetailPublic.as_view(), name="public-notice-detail"),
]
