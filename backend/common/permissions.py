from rest_framework.permissions import BasePermission


def _extract_role(user) -> str:
    if not user or not getattr(user, 'is_authenticated', False):
        return ''
    return getattr(user, 'role', '')


class IsAdminRole(BasePermission):
    message = 'Admin authorization required.'

    def has_permission(self, request, view):
        return _extract_role(request.user) == 'ADMIN'


class IsFacultyOrAdminRole(BasePermission):
    message = 'Faculty or Admin authorization required.'

    def has_permission(self, request, view):
        return _extract_role(request.user) in ('FACULTY', 'ADMIN')


class IsStudentOwner(BasePermission):
    message = 'Student sign-in required.'

    def has_permission(self, request, view):
        role = _extract_role(request.user)
        return role in ('STUDENT', 'ADMIN')

    def has_object_permission(self, request, view, obj):
        role = _extract_role(request.user)
        if role == 'ADMIN':
            return True
        if role != 'STUDENT':
            return False
        rid = getattr(request.user, 'registration_id', None)
        uid = getattr(request.user, 'id', None)
        if hasattr(obj, 'registration_id') and rid:
            return str(obj.registration_id) == str(rid)
        if hasattr(obj, 'id') and rid:
            return str(obj.id) == str(rid)
        if hasattr(obj, 'user_id') and uid:
            return obj.user_id == uid
        return False
