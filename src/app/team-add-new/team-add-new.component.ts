import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-team-add-new',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './team-add-new.component.html',
  styleUrls: ['./team-add-new.component.css'],
})
export class TeamAddNewComponent {
  privilegeMap: { [category: string]: string[] } = {
    CLASSROOM: ['CLASSROOM_DELETE', 'CLASSROOM_EDIT'],
    LIVE_CLASS: ['LIVE_CLASS_START', 'LIVE_CLASS_JOIN', 'LIVE_CLASS_STOP'],
    RESOURCES: [
      'RESOURCE_ADD',
      'RESOURCE_EDIT',
      'RESOURCE_VIEW',
      'RESOURCE_DELETE',
    ],
    MESSAGES: ['MESSAGE_SEND', 'MESSAGE_VIEW', 'MESSAGE_DELETE'],
    ASSESSMENTS: [
      'ASSESSMENT_CREATE',
      'ASSESSMENT_EDIT',
      'ASSESSMENT_VIEW',
      'ASSESSMENT_DELETE',
    ],
    ASSIGNMENTS: [
      'ASSIGNMENT_CREATE',
      'ASSIGNMENT_EDIT',
      'ASSIGNMENT_VIEW',
      'ASSIGNMENT_DELETE',
    ],
    STUDENTS: ['STUDENT_ADD', 'STUDENT_EDIT', 'STUDENT_VIEW', 'STUDENT_REMOVE'],
    ATTENDANCE: [
      'ATTENDANCE_ADD',
      'ATTENDANCE_EDIT',
      'ATTENDANCE_VIEW',
      'ATTENDANCE_DELETE',
    ],
    MANAGE_TEAM: [
      'TEAM_MEMBER_ADD',
      'TEAM_MEMBER_EDIT',
      'TEAM_MEMBER_VIEW',
      'TEAM_MEMBER_REMOVE',
    ],
    TUTOR: ['TUTOR_ADD', 'TUTOR_REMOVE', 'TUTOR_VIEW'],
    TIME_TABLE: ['TIME_TABLE_CREATE', 'TIME_TABLE_VIEW', 'TIME_TABLE_DELETE'],
    CLASS_PARTICIPATION: [
      'CLASS_PARTICIPATION_CREATE',
      'CLASS_PARTICIPATION_EDIT',
      'CLASS_PARTICIPATION_VIEW',
      'CLASS_PARTICIPATION_DELETE',
    ],
    LESSON_PLAN: ['LESSON_PLAN_CREATE', 'LESSON_PLAN_VIEW', 'LESSON_PLAN_EDIT'],
  };

  rolePrivilegesMap: { [role: string]: string[] } = {
    ADMIN: [
      /* full ADMIN privileges */
    ],
    ANALYST: [
      /* full ANALYST privileges */
    ],
    BROADCASTER: [
      /* BROADCASTER privileges */
    ],
  };

  allRoles: string[] = [];
  selectedRole: string = '';
  baseRole: string = '';
  roleDisplayName: string = '';
  selectedPrivileges: string[] = [];

  customRoles: { [role: string]: string[] } = {};
  customCount: { [role: string]: number } = {};

  ngOnInit() {
    this.allRoles = Object.keys(this.rolePrivilegesMap);
    this.setRole('ADMIN'); // default
  }

  setRole(role: string) {
    this.baseRole = role;
    this.selectedRole = role;
    this.roleDisplayName = this.capitalize(role);

    const privileges = this.rolePrivilegesMap[role.toUpperCase()];
    this.selectedPrivileges = privileges ? [...privileges] : [];
  }

  togglePrivilege(privilege: string, event: any) {
    console.log(`event: ${event}`);
    console.log(
      `Toggling privilege: ${privilege}, checked: ${event.target.checked}`
    );
    

    if (event.target.checked) {
      if (!this.selectedPrivileges.includes(privilege)) {
        this.selectedPrivileges.push(privilege);
      }
    } else {
      this.selectedPrivileges = this.selectedPrivileges.filter(
        (p) => p !== privilege
      );
    }

    this.detectCustomChange();
  }

  detectCustomChange() {
    const original = this.rolePrivilegesMap[this.baseRole.toUpperCase()] || [];
    const current = [...this.selectedPrivileges].sort();
    const expected = [...original].sort();

    const isSame =
      current.length === expected.length &&
      current.every((v, i) => v === expected[i]);

    if (!isSame) {
      const base = this.baseRole.toLowerCase();
      this.customCount[base] = (this.customCount[base] || 0) + 1;

      const customName = `custom_${base}_${this.customCount[base]}`;
      this.selectedRole = customName;
      this.roleDisplayName = this.capitalize(customName);
      this.customRoles[customName] = [...this.selectedPrivileges];
    } else {
      this.selectedRole = this.baseRole;
      this.roleDisplayName = this.capitalize(this.baseRole);
    }
  }

  capitalize(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

  get roleKeys(): string[] {
    return this.allRoles;
  }

  get privilegeSections(): string[] {
    return Object.keys(this.privilegeMap);
  }

  submit() {
    console.log('Selected Role:', this.selectedRole);
    console.log('Privileges:', this.selectedPrivileges);
    alert(`Saved: ${this.roleDisplayName}`);
  }
}
