import bcrypt from "bcryptjs";

const adminPassword = bcrypt.hashSync("DemoAdmin123", 10);
const userPassword = bcrypt.hashSync("DemoUser123", 10);

const state = {
  users: [
    {
      id: 1,
      fname: "Demo",
      lname: "Admin",
      email: "admin@demo.local",
      password: adminPassword,
      userType: "Admin",
      gender: "Male",
      department: "Admin",
      phone: "9876543210",
      profilePicture: "",
      isLoggedIn: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 2,
      fname: "Demo",
      lname: "User",
      email: "user@demo.local",
      password: userPassword,
      userType: "User",
      gender: "Female",
      department: "GeoInformatics",
      phone: "9123456780",
      profilePicture: "",
      isLoggedIn: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  departments: [
    { id: 1, name: "Admin", description: "Administration", manager: "Demo Admin" },
    { id: 2, name: "GeoInformatics", description: "Spatial analysis", manager: "Demo User" },
    { id: 3, name: "Defense", description: "Secure documents", manager: "Operations Lead" },
  ],
  files: [
    {
      id: 1,
      pdf: "1726948979486DEPLOYMENT SCRIPT DETAILS AND PROCEDURES.pdf",
      docName: "Deployment Procedure",
      docNumber: "DOC-001",
      department: "Admin",
      remarks: "Public demo document",
      version: "01",
      accessControl: "public",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 2,
      pdf: "1726734175559flow diagram3.pdf",
      docName: "System Flow Diagram",
      docNumber: "DOC-002",
      department: "GeoInformatics",
      remarks: "Internal architecture overview",
      version: "02",
      accessControl: "private",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  requests: [
    {
      id: 1,
      userId: 2,
      documentId: 2,
      content: "Requesting access for portfolio review.",
      requestStatus: "Pending",
      updatedBy: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  notifications: [
    {
      id: 1,
      message: "Welcome to the portfolio demo. Use the seeded accounts to explore the system.",
      recipients: [1, 2],
      recipientsGroup: "Admin",
      readBy: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  nextIds: {
    user: 3,
    department: 4,
    file: 3,
    request: 2,
    notification: 2,
  },
};

function sanitizeUser(user) {
  if (!user) return null;
  const { password, ...safeUser } = user;
  return safeUser;
}

function touch(record) {
  return { ...record, updatedAt: new Date().toISOString() };
}

export async function demoLogin(email, password) {
  const user = state.users.find((item) => item.email.toLowerCase() === email.toLowerCase());
  if (!user) return null;

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return false;

  user.isLoggedIn = true;
  user.updatedAt = new Date().toISOString();
  return sanitizeUser(user);
}

export function demoLogout(email) {
  const user = state.users.find((item) => item.email.toLowerCase() === email.toLowerCase());
  if (!user) return null;
  user.isLoggedIn = false;
  user.updatedAt = new Date().toISOString();
  return sanitizeUser(user);
}

export function demoGetUserByEmail(email) {
  return sanitizeUser(
    state.users.find((item) => item.email.toLowerCase() === email.toLowerCase())
  );
}

export function demoGetUserById(userId) {
  return sanitizeUser(state.users.find((item) => item.id === Number(userId)));
}

export function demoListUsers() {
  return state.users.map(sanitizeUser);
}

export async function demoRegisterUser(payload) {
  const exists = state.users.find(
    (item) => item.email.toLowerCase() === payload.email.toLowerCase()
  );
  if (exists) return null;

  const user = {
    id: state.nextIds.user++,
    fname: payload.fname,
    lname: payload.lname,
    email: payload.email,
    password: await bcrypt.hash(payload.password, 10),
    userType: payload.userType || "User",
    phone: payload.phone || "",
    department: payload.department || "GeoInformatics",
    gender: payload.gender || "Other",
    profilePicture: payload.profilePicture || "",
    isLoggedIn: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  state.users.push(user);
  return sanitizeUser(user);
}

export function demoUpdateUser(userId, updates) {
  const index = state.users.findIndex((item) => item.id === Number(userId));
  if (index === -1) return null;
  state.users[index] = touch({ ...state.users[index], ...updates });
  return sanitizeUser(state.users[index]);
}

export function demoDeleteUser(userId) {
  const index = state.users.findIndex((item) => item.id === Number(userId));
  if (index === -1) return false;
  state.users.splice(index, 1);
  return true;
}

export function demoListDepartments() {
  return state.departments.map((item) => ({ ...item }));
}

export function demoAddDepartment(payload) {
  const exists = state.departments.find(
    (item) => item.name.toLowerCase() === payload.name.toLowerCase()
  );
  if (exists) return null;

  const department = {
    id: state.nextIds.department++,
    name: payload.name,
    description: payload.description,
    manager: payload.manager,
  };
  state.departments.push(department);
  return department;
}

export function demoListFiles() {
  return state.files.map((item) => ({ ...item }));
}

export function demoListPublicFiles() {
  return state.files.filter((item) => item.accessControl === "public").map((item) => ({ ...item }));
}

export function demoGetFile(fileId) {
  const file = state.files.find((item) => item.id === Number(fileId));
  return file ? { ...file } : null;
}

export function demoCreateFile(payload) {
  const file = {
    id: state.nextIds.file++,
    pdf: payload.pdf,
    docName: payload.docName,
    docNumber: payload.docNumber,
    department: payload.department,
    remarks: payload.remarks || "",
    version: payload.version || "01",
    accessControl: payload.accessControl || "public",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  state.files.push(file);
  return { ...file };
}

export function demoDeleteFile(fileId) {
  const index = state.files.findIndex((item) => item.id === Number(fileId));
  if (index === -1) return null;
  const [file] = state.files.splice(index, 1);
  return file;
}

export function demoUpdateFile(fileId, payload) {
  const existing = state.files.find((item) => item.id === Number(fileId));
  if (!existing) return null;

  const relatedVersions = state.files
    .filter(
      (item) => item.docName === payload.docName && item.department === payload.department
    )
    .map((item) => Number(item.version))
    .filter((item) => !Number.isNaN(item));
  const nextVersionNumber = relatedVersions.length > 0 ? Math.max(...relatedVersions) + 1 : 1;

  return demoCreateFile({
    pdf: payload.pdf,
    docName: payload.docName,
    docNumber: payload.docNumber,
    department: payload.department,
    remarks: payload.remarks,
    version: String(nextVersionNumber).padStart(2, "0"),
    accessControl: existing.accessControl,
  });
}

export function demoSetAccessControl(fileId, accessControl) {
  const index = state.files.findIndex((item) => item.id === Number(fileId));
  if (index === -1) return null;
  state.files[index] = touch({ ...state.files[index], accessControl });
  return { ...state.files[index] };
}

export function demoCreateRequest(payload) {
  const request = {
    id: state.nextIds.request++,
    userId: Number(payload.userId),
    documentId: Number(payload.documentId),
    content: payload.content,
    requestStatus: "Pending",
    updatedBy: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  state.requests.push(request);
  return { ...request };
}

export function demoListRequests() {
  return state.requests.map((request) => ({
    ...request,
    user: demoGetUserById(request.userId),
    document: demoGetFile(request.documentId),
    updater: request.updatedBy ? demoGetUserById(request.updatedBy) : null,
  }));
}

export function demoUpdateRequest(requestId, status) {
  const index = state.requests.findIndex((item) => item.id === Number(requestId));
  if (index === -1) return null;
  state.requests[index] = touch({ ...state.requests[index], requestStatus: status });
  return { ...state.requests[index] };
}

export function demoCreateNotification(message, recipientIds, recipientsGroup = null) {
  const notification = {
    id: state.nextIds.notification++,
    message,
    recipients: recipientIds.map(Number),
    recipientsGroup,
    readBy: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  state.notifications.unshift(notification);
  return { ...notification };
}

export function demoCreateGroupNotification(message, department) {
  const recipientIds = state.users
    .filter((item) => item.department === department || (department === "Admin" && item.userType === "Admin"))
    .map((item) => item.id);
  return demoCreateNotification(message, recipientIds, department);
}

export function demoListNotificationsByUserId(userId) {
  return state.notifications
    .filter((item) => item.recipients.includes(Number(userId)))
    .map((item) => ({ ...item }));
}

export function demoMarkNotificationAsRead(userId, notificationId) {
  const index = state.notifications.findIndex((item) => item.id === Number(notificationId));
  if (index === -1) return null;
  const notification = state.notifications[index];
  if (!notification.readBy.includes(Number(userId))) {
    notification.readBy.push(Number(userId));
    notification.updatedAt = new Date().toISOString();
  }
  return { ...notification };
}

export function demoGetMetrics() {
  return {
    totalNonAdminUsers: state.users.filter((item) => item.userType === "User").length,
    totalAdminUsers: state.users.filter((item) => item.userType === "Admin").length,
    totalDocumentsUploaded: state.files.length,
    totalRequests: state.requests.length,
    totalDraftDocuments: state.files.filter((item) => item.accessControl === "private").length,
    totalOnlineUsers: state.users.filter((item) => item.isLoggedIn).length,
  };
}
