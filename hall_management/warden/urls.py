from django.urls import path
from .views import AllStudentsView, ApproveStudentView, DeleteStudentView, TransactionsView, ComplaintsAdminView, ResolveComplaintView,NoticeListCreateView,NoticeDeleteView,AddStudentView

urlpatterns = [
    path("students/", AllStudentsView.as_view()),
    path('students/add/', AddStudentView.as_view(), name='add-student'),
    path("students/<int:user_id>/approve/", ApproveStudentView.as_view()),
    path("students/<int:id>/", DeleteStudentView.as_view()),
    path("transactions/", TransactionsView.as_view()),
    path("complaints/", ComplaintsAdminView.as_view()),
    path("complaints/<int:complaint_id>/resolve/", ResolveComplaintView.as_view()),
    path("notices/", NoticeListCreateView.as_view()),
    path("notices/<int:pk>/", NoticeDeleteView.as_view()),
]
