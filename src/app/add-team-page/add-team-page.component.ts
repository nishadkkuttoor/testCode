import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-team-page',
  imports: [FormsModule, CommonModule],
  templateUrl: './add-team-page.component.html',
  styleUrl: './add-team-page.component.css',
  standalone: true,
})
export class AddTeamPageComponent {
  // Default user info (can be loaded from backend or service)
  user = {
    name: 'Nishad K',
    email: 'nishad@example.com',
    profileImage: 'https://via.placeholder.com/60', // Replace with actual image
  };

  roles: string[] = ['Admin', 'Teacher', 'Assistant'];

  privilegesMap: { [key: string]: string[] } = {
    Admin: [
      'Add Student',
      'Create Classroom',
      'Delete Classroom',
      'Assign Teacher',
      'Manage Courses',
    ],
    Teacher: ['Add Student', 'Create Assignment', 'Grade Students'],
    Assistant: ['View Assignments', 'Assist Students'],
  };

  selectedRole: string = 'Admin';
  availablePrivileges: string[] = [
    'Add Student',
    'Create Classroom',
    'Delete Classroom',
    'Assign Teacher',
    'Manage Courses',
  ];
  selectedPrivileges: string[] = [
    'Add Student',
    'Create Classroom',
    'Delete Classroom',
    'Assign Teacher',
    'Manage Courses',
  ];

  onRoleChange() {
    this.availablePrivileges = this.privilegesMap[this.selectedRole] || [];
    this.selectedPrivileges = [...this.availablePrivileges]; // auto-select all
  }

  togglePrivilege(privilege: string, event: Event) {
    const checked = (event.target as HTMLInputElement).checked;
    if (checked) {
      if (!this.selectedPrivileges.includes(privilege)) {
        this.selectedPrivileges.push(privilege);
      }
    } else {
      this.selectedPrivileges = this.selectedPrivileges.filter(
        (p) => p !== privilege
      );
    }
  }

  submit() {
    const newMember = {
      name: this.user.name,
      email: this.user.email,
      role: this.selectedRole,
      privileges: this.selectedPrivileges,
    };

    console.log('Team Member:', newMember);
    alert('Team Member added successfully!');
  }
}
