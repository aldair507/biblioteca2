import React, { useState, useEffect } from "react";
import { Book, User, Calendar, AlertCircle, Users, Crown, GraduationCap, BookOpen, Clock, Loader } from "lucide-react";

// =====================================================
// SERVICIOS - Fácil integración con backend
// =====================================================

// Configuración de roles (esto vendría del backend)
const ROLE_CONFIG = {
  decano: { 
    name: "Decano", 
    priority: 1, 
    maxLoans: 15, 
    loanPeriod: 60,
    color: "bg-purple-100 text-purple-800 border-purple-300",
    icon: Crown
  },
  secretario: { 
    name: "Secretario", 
    priority: 2, 
    maxLoans: 10, 
    loanPeriod: 45,
    color: "bg-blue-100 text-blue-800 border-blue-300",
    icon: User
  },
  docente: { 
    name: "Docente", 
    priority: 3, 
    maxLoans: 8, 
    loanPeriod: 30,
    color: "bg-green-100 text-green-800 border-green-300",
    icon: GraduationCap
  },
  estudiante: { 
    name: "Estudiante", 
    priority: 4, 
    maxLoans: 3, 
    loanPeriod: 15,
    color: "bg-yellow-100 text-yellow-800 border-yellow-300",
    icon: BookOpen
  }
};

// Simulación de APIs - Reemplazar con llamadas HTTP reales
class LibraryAPI {
  
  // GET /api/books
  static async getBooks() {
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return [
      { 
        id: 1, 
        title: "Clean Code", 
        author: "Robert C. Martin", 
        available: 2,
        total: 3,
        category: "Programación",
        isbn: "978-0132350884",
        createdAt: "2024-01-15T10:00:00Z",
        updatedAt: "2024-09-21T10:00:00Z"
      },
      { 
        id: 2, 
        title: "Design Patterns", 
        author: "Gang of Four", 
        available: 0,
        total: 2,
        category: "Arquitectura de Software",
        isbn: "978-0201633612",
        createdAt: "2024-01-16T10:00:00Z",
        updatedAt: "2024-09-20T15:30:00Z"
      },
      { 
        id: 3, 
        title: "JavaScript: The Good Parts", 
        author: "Douglas Crockford", 
        available: 1,
        total: 2,
        category: "Desarrollo Web",
        isbn: "978-0596517748",
        createdAt: "2024-01-17T10:00:00Z",
        updatedAt: "2024-09-21T09:15:00Z"
      },
      {
        id: 4,
        title: "Introduction to Algorithms",
        author: "Thomas H. Cormen",
        available: 3,
        total: 4,
        category: "Algoritmos",
        isbn: "978-0262033848",
        createdAt: "2024-01-18T10:00:00Z",
        updatedAt: "2024-09-21T08:45:00Z"
      }
    ];
  }

  // GET /api/users
  static async getUsers() {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    return [
      { 
        id: 1, 
        name: "María García", 
        email: "maria.garcia@universidad.edu",
        role: "estudiante",
        faculty: "Ingeniería",
        studentId: "EST001",
        isActive: true,
        createdAt: "2024-01-10T08:00:00Z"
      },
      { 
        id: 2, 
        name: "Dr. Juan Pérez", 
        email: "juan.perez@universidad.edu",
        role: "decano",
        faculty: "Ingeniería",
        employeeId: "DEC001",
        isActive: true,
        createdAt: "2023-06-15T08:00:00Z"
      },
      { 
        id: 3, 
        name: "Ana López", 
        email: "ana.lopez@universidad.edu",
        role: "docente",
        faculty: "Ciencias",
        employeeId: "DOC001",
        isActive: true,
        createdAt: "2023-09-01T08:00:00Z"
      },
      { 
        id: 4, 
        name: "Carlos Ruiz", 
        email: "carlos.ruiz@universidad.edu",
        role: "secretario",
        faculty: "Administración",
        employeeId: "SEC001",
        isActive: true,
        createdAt: "2023-08-15T08:00:00Z"
      },
      { 
        id: 5, 
        name: "Pedro González", 
        email: "pedro.gonzalez@universidad.edu",
        role: "estudiante",
        faculty: "Medicina",
        studentId: "EST002",
        isActive: true,
        createdAt: "2024-02-01T08:00:00Z"
      }
    ];
  }

  // GET /api/loans
  static async getLoans() {
    await new Promise(resolve => setTimeout(resolve, 200));
    return []; // Inicialmente vacío
  }

  // GET /api/reservations  
  static async getReservations() {
    await new Promise(resolve => setTimeout(resolve, 200));
    return []; // Inicialmente vacío
  }

  // POST /api/loans
  static async createLoan(loanData) {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // Simular validaciones del backend
    const response = {
      success: true,
      data: {
        id: Date.now(),
        ...loanData,
        status: 'active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      message: "Préstamo creado exitosamente"
    };

    return response;
  }

  // POST /api/reservations
  static async createReservation(reservationData) {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const response = {
      success: true,
      data: {
        id: Date.now(),
        ...reservationData,
        status: 'waiting',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      message: "Reserva creada exitosamente"
    };

    return response;
  }

  // PUT /api/loans/:id/return
  static async returnLoan(loanId) {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      success: true,
      data: { loanId, returnedAt: new Date().toISOString() },
      message: "Libro devuelto exitosamente"
    };
  }

  // GET /api/loans/user/:userId
  static async getUserLoans(userId) {
    const allLoans = await this.getLoans();
    return allLoans.filter(loan => loan.userId === userId);
  }

  // GET /api/reservations/user/:userId  
  static async getUserReservations(userId) {
    const allReservations = await this.getReservations();
    return allReservations.filter(res => res.userId === userId);
  }

  // GET /api/reservations/book/:bookId
  static async getBookReservations(bookId) {
    const allReservations = await this.getReservations();
    return allReservations.filter(res => res.bookId === bookId);
  }
}

// =====================================================
// HOOKS PERSONALIZADOS - Lógica reutilizable
// =====================================================

// Hook para manejar datos de la API
const useApiData = (apiCall, dependencies = []) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        const result = await apiCall();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, dependencies);

  return { data, setData, loading, error, refetch: () => fetchData() };
};

// Hook para notificaciones
const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);

  const showNotification = (type, message, duration = 4000) => {
    const id = Date.now();
    const notification = { id, type, message };
    
    setNotifications(prev => [...prev, notification]);
    
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, duration);
  };

  return { notifications, showNotification };
};

// =====================================================
// UTILIDADES - Funciones auxiliares
// =====================================================

const DateUtils = {
  addDays: (date, days) => {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result.toISOString().split('T')[0];
  },
  
  formatDate: (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES');
  },
  
  isOverdue: (dueDate) => {
    return new Date(dueDate) < new Date();
  }
};

const ReservationUtils = {
  // Ordenar reservas por prioridad y fecha
  sortByPriority: (reservations) => {
    return [...reservations].sort((a, b) => {
      const priorityA = ROLE_CONFIG[a.user.role].priority;
      const priorityB = ROLE_CONFIG[b.user.role].priority;
      
      if (priorityA !== priorityB) {
        return priorityA - priorityB;
      }
      
      return new Date(a.createdAt) - new Date(b.createdAt);
    });
  },

  // Calcular posición de un usuario en la cola
  getUserPosition: (reservations, userId) => {
    const sortedReservations = ReservationUtils.sortByPriority(reservations);
    return sortedReservations.findIndex(r => r.userId === userId) + 1;
  }
};

// =====================================================
// COMPONENTE PRINCIPAL
// =====================================================

export default function LibrarySystemBackendReady() {
  // Estados principales
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  
  // APIs con hooks personalizados
  const { data: books, setData: setBooks, loading: booksLoading } = useApiData(LibraryAPI.getBooks);
  const { data: users, loading: usersLoading } = useApiData(LibraryAPI.getUsers);
  const { data: loans, setData: setLoans } = useApiData(LibraryAPI.getLoans);
  const { data: reservations, setData: setReservations } = useApiData(LibraryAPI.getReservations);
  
  // Notificaciones
  const { notifications, showNotification } = useNotifications();

  // Establecer usuario por defecto
  useEffect(() => {
    if (users.length > 0 && !currentUser) {
      setCurrentUser(users[0]);
    }
  }, [users, currentUser]);

  // =====================================================
  // LÓGICA DE NEGOCIO
  // =====================================================

  const validateLoanRequest = async (bookId, userId) => {
    const book = books.find(b => b.id === bookId);
    const user = users.find(u => u.id === userId);
    const userRole = ROLE_CONFIG[user.role];
    const userLoans = loans.filter(l => l.userId === userId);
    const userReservations = reservations.filter(r => r.userId === userId);

    // Validaciones
    if (!book || !user) {
      throw new Error('Libro o usuario no encontrado');
    }

    if (userLoans.some(loan => loan.bookId === bookId)) {
      throw new Error(`Ya tienes prestado "${book.title}"`);
    }

    if (userLoans.length >= userRole.maxLoans) {
      throw new Error(`Límite de préstamos alcanzado (${userRole.maxLoans} máximo)`);
    }

    if (userReservations.some(res => res.bookId === bookId)) {
      throw new Error(`Ya tienes una reserva activa para "${book.title}"`);
    }

    return { book, user, userRole };
  };

  const handleLoanRequest = async (bookId) => {
    if (!currentUser || isLoading) return;
    
    setIsLoading(true);
    try {
      const { book, user, userRole } = await validateLoanRequest(bookId, currentUser.id);

      if (book.available > 0) {
        // Crear préstamo directo
        const loanData = {
          bookId: book.id,
          userId: user.id,
          bookTitle: book.title,
          bookAuthor: book.author,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
          },
          loanDate: new Date().toISOString().split('T')[0],
          dueDate: DateUtils.addDays(new Date(), userRole.loanPeriod),
          maxRenewals: userRole.maxRenewals || 2,
          currentRenewals: 0
        };

        const response = await LibraryAPI.createLoan(loanData);
        
        if (response.success) {
          // Actualizar estado local
          setLoans(prev => [...prev, response.data]);
          setBooks(prev => prev.map(b => 
            b.id === bookId ? { ...b, available: b.available - 1 } : b
          ));
          
          showNotification('success', `✅ Préstamo aprobado: "${book.title}"`);
        }
      } else {
        // Crear reserva
        const reservationData = {
          bookId: book.id,
          userId: user.id,
          bookTitle: book.title,
          bookAuthor: book.author,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
          }
        };

        const response = await LibraryAPI.createReservation(reservationData);
        
        if (response.success) {
          // Calcular posición en la cola
          const bookReservations = reservations.filter(r => r.bookId === bookId);
          const newReservations = [...bookReservations, response.data];
          const position = ReservationUtils.getUserPosition(newReservations, user.id);
          
          setReservations(prev => [...prev, response.data]);
          
          showNotification('info', 
            `📋 Agregado a reservas en posición #${position} (${userRole.name})`
          );
        }
      }
    } catch (error) {
      showNotification('error', error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReturnBook = async (loanId) => {
    setIsLoading(true);
    try {
      const loan = loans.find(l => l.id === loanId);
      if (!loan) return;

      const response = await LibraryAPI.returnLoan(loanId);
      
      if (response.success) {
        // Quitar préstamo
        setLoans(prev => prev.filter(l => l.id !== loanId));
        
        // Buscar siguiente reserva
        const bookReservations = reservations.filter(r => r.bookId === loan.bookId);
        const sortedReservations = ReservationUtils.sortByPriority(bookReservations);
        const nextReservation = sortedReservations[0];

        if (nextReservation) {
          // Asignar a siguiente usuario
          const nextUser = users.find(u => u.id === nextReservation.userId);
          const nextUserRole = ROLE_CONFIG[nextUser.role];
          
          const newLoanData = {
            bookId: loan.bookId,
            userId: nextUser.id,
            bookTitle: loan.bookTitle,
            bookAuthor: loan.bookAuthor,
            user: nextUser,
            loanDate: new Date().toISOString().split('T')[0],
            dueDate: DateUtils.addDays(new Date(), nextUserRole.loanPeriod),
          };

          const newLoanResponse = await LibraryAPI.createLoan(newLoanData);
          
          setLoans(prev => [...prev, newLoanResponse.data]);
          setReservations(prev => prev.filter(r => r.id !== nextReservation.id));
          
          showNotification('info', 
            `📢 "${loan.bookTitle}" asignado a ${nextUser.name} (${nextUserRole.name})`
          );
        } else {
          // Aumentar stock
          setBooks(prev => prev.map(b => 
            b.id === loan.bookId ? { ...b, available: b.available + 1 } : b
          ));
          showNotification('success', `📚 "${loan.bookTitle}" devuelto y disponible`);
        }
      }
    } catch (error) {
      showNotification('error', 'Error al devolver el libro');
    } finally {
      setIsLoading(false);
    }
  };

  // =====================================================
  // DATOS DERIVADOS
  // =====================================================

  const currentUserLoans = currentUser ? loans.filter(l => l.userId === currentUser.id) : [];
  const currentUserReservations = currentUser ? reservations.filter(r => r.userId === currentUser.id) : [];
  
  // =====================================================
  // RENDER
  // =====================================================

  if (usersLoading || booksLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader className="h-8 w-8 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Cargando sistema bibliotecario...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Book className="h-8 w-8 text-blue-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Sistema Bibliotecario</h1>
                <p className="text-gray-600 text-sm">Preparado para integración con backend</p>
              </div>
            </div>
            
            {currentUser && (
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="font-medium text-gray-800">{currentUser.name}</p>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 text-xs rounded-full border ${ROLE_CONFIG[currentUser.role].color}`}>
                      {ROLE_CONFIG[currentUser.role].name}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6 space-y-6">
        {/* Selector de Usuario */}
        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-600" />
            Usuario Activo
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {users.map((user) => {
              const roleData = ROLE_CONFIG[user.role];
              const Icon = roleData.icon;
              return (
                <button
                  key={user.id}
                  onClick={() => setCurrentUser(user)}
                  disabled={isLoading}
                  className={`p-4 border rounded-lg text-left hover:bg-gray-50 transition-colors disabled:opacity-50 ${
                    currentUser?.id === user.id 
                      ? 'border-blue-500 bg-blue-50' 
                      : 'border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="h-4 w-4" />
                    <span className={`text-xs px-2 py-1 rounded-full ${roleData.color}`}>
                      {roleData.name}
                    </span>
                  </div>
                  <p className="font-medium text-sm text-gray-800">{user.name}</p>
                  <p className="text-xs text-gray-600 mt-1">
                    Prioridad {roleData.priority} • {roleData.maxLoans} libros máx
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Catálogo */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-6 border-b">
                <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  <BookOpen className="h-6 w-6 text-blue-600" />
                  Catálogo de Libros
                </h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {books.map((book) => (
                    <div key={book.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <h3 className="font-bold text-gray-800">{book.title}</h3>
                          <p className="text-gray-600 text-sm">{book.author}</p>
                          <p className="text-xs text-gray-500">{book.category}</p>
                          <p className="text-xs text-gray-400 mt-1">ISBN: {book.isbn}</p>
                        </div>
                        <div className="text-right">
                          <p className={`text-sm font-medium ${book.available > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {book.available}/{book.total}
                          </p>
                          <p className="text-xs text-gray-500">disponibles</p>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <button
                          onClick={() => handleLoanRequest(book.id)}
                          disabled={isLoading || !currentUser}
                          className={`w-full py-2 px-4 rounded-lg font-medium text-sm transition-colors ${
                            book.available > 0
                              ? 'bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-400'
                              : 'bg-orange-600 text-white hover:bg-orange-700 disabled:bg-orange-400'
                          } disabled:cursor-not-allowed`}
                        >
                          {isLoading ? '⏳ Procesando...' : 
                           book.available > 0 ? '📚 Solicitar Préstamo' : '📋 Hacer Reserva'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Panel de Usuario */}
          <div className="space-y-6">
            {/* Mis Préstamos */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-4 border-b bg-blue-50">
                <h3 className="font-bold text-gray-800 flex items-center gap-2">
                  <Book className="h-5 w-5 text-blue-600" />
                  Mis Préstamos ({currentUserLoans.length})
                </h3>
              </div>
              <div className="p-4">
                {currentUserLoans.length === 0 ? (
                  <p className="text-gray-600 text-sm">No tienes préstamos activos.</p>
                ) : (
                  <div className="space-y-3">
                    {currentUserLoans.map((loan) => (
                      <div key={loan.id} className="border border-blue-200 rounded-lg p-3 bg-blue-50">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 className="font-medium text-gray-800 text-sm">{loan.bookTitle}</h4>
                            <p className="text-xs text-gray-600">{loan.bookAuthor}</p>
                            <div className="flex items-center gap-1 mt-1">
                              <Calendar className="h-3 w-3 text-gray-500" />
                              <span className="text-xs text-gray-500">
                                Vence: {DateUtils.formatDate(loan.dueDate)}
                              </span>
                            </div>
                          </div>
                          <button
                            onClick={() => handleReturnBook(loan.id)}
                            disabled={isLoading}
                            className="px-3 py-1 bg-red-500 text-white rounded text-xs hover:bg-red-600 disabled:opacity-50"
                          >
                            Devolver
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Mis Reservas */}
            <div className="bg-white rounded-lg shadow-sm border">
              <div className="p-4 border-b bg-yellow-50">
                <h3 className="font-bold text-gray-800 flex items-center gap-2">
                  <Clock className="h-5 w-5 text-yellow-600" />
                  Mis Reservas ({currentUserReservations.length})
                </h3>
              </div>
              <div className="p-4">
                {currentUserReservations.length === 0 ? (
                  <p className="text-gray-600 text-sm">No tienes reservas pendientes.</p>
                ) : (
                  <div className="space-y-3">
                    {currentUserReservations.map((reservation) => {
                      const bookReservations = reservations.filter(r => r.bookId === reservation.bookId);
                      const position = ReservationUtils.getUserPosition(bookReservations, currentUser.id);
                      
                      return (
                        <div key={reservation.id} className="border border-yellow-200 rounded-lg p-3 bg-yellow-50">
                          <h4 className="font-medium text-gray-800 text-sm">{reservation.bookTitle}</h4>
                          <p className="text-xs text-gray-600">{reservation.bookAuthor}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-xs text-yellow-700 font-medium">
                              Posición: #{position}
                            </span>
                            <span className={`text-xs px-2 py-1 rounded-full ${ROLE_CONFIG[currentUser.role].color}`}>
                              {ROLE_CONFIG[currentUser.role].name}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Vista Global */}
        <div className="bg-white rounded-lg shadow-sm border">
          <div className="p-6 border-b">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <Users className="h-6 w-6 text-green-600" />
              Estado Global del Sistema
            </h2>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Préstamos Globales */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Préstamos Activos ({loans.length})</h3>
                {loans.length === 0 ? (
                  <p className="text-gray-600 text-sm">No hay préstamos activos.</p>
                ) : (
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {loans.map((loan) => {
                      const roleData = ROLE_CONFIG[loan.user.role];
                      return (
                        <div key={loan.id} className="p-3 border rounded-lg bg-green-50">
                          <div className="flex justify-between items-start">
                            <div>
                              <p className="font-medium text-sm text-gray-800">{loan.bookTitle}</p>
                              <p className="text-xs text-gray-600">{loan.user.name}</p>
                              <p className="text-xs text-gray-500">
                                Vence: {DateUtils.formatDate(loan.dueDate)}
                              </p>
                            </div>
                            <span className={`text-xs px-2 py-1 rounded-full ${roleData.color}`}>
                              {roleData.name}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Reservas Globales */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Cola de Reservas ({reservations.length})</h3>
                {reservations.length === 0 ? (
                  <p className="text-gray-600 text-sm">No hay reservas pendientes.</p>
                ) : (
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {books.filter(book => reservations.some(r => r.bookId === book.id)).map(book => {
                      const bookReservations = reservations.filter(r => r.bookId === book.id);
                      const sortedReservations = ReservationUtils.sortByPriority(bookReservations);
                      
                      return (
                        <div key={book.id} className="border rounded-lg p-3 bg-yellow-50">
                          <h4 className="font-medium text-sm text-gray-800 mb-2">{book.title}</h4>
                          <div className="space-y-1">
                            {sortedReservations.map((reservation, index) => {
                              const roleData = ROLE_CONFIG[reservation.user.role];
                              return (
                                <div key={reservation.id} className="flex justify-between items-center text-xs">
                                  <span>#{index + 1} {reservation.user.name}</span>
                                  <span className={`px-2 py-1 rounded-full ${roleData.color}`}>
                                    {roleData.name}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-20 flex items-center justify-center z-40">
          <div className="bg-white rounded-lg p-6 shadow-xl">
            <div className="flex items-center gap-3">
              <Loader className="h-6 w-6 text-blue-600 animate-spin" />
              <p className="text-gray-700">Procesando...</p>
            </div>
          </div>
        </div>
      )}

      {/* Notifications */}
      <div className="fixed bottom-6 right-6 z-50 space-y-2">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`px-6 py-4 rounded-lg shadow-lg text-white max-w-sm transform transition-all duration-300 ${
              notification.type === "success" ? "bg-green-500" :
              notification.type === "error" ? "bg-red-500" :
              notification.type === "warning" ? "bg-yellow-500" :
              "bg-blue-500"
            }`}
          >
            <div className="flex items-start gap-2">
              <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
              <p className="text-sm">{notification.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}