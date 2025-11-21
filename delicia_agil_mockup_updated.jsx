import React, { useState } from 'react';
import { ShoppingCart, Package, Users, FileText, Menu, X, Plus, Search, Edit, Trash2, Download, Filter, CheckCircle, Clock, XCircle, Home, MessageCircle, Paperclip, Image as ImageIcon, Mic } from 'lucide-react';

// Original file path for reference (you can use this as URL when needed): /mnt/data/delicia-agil-mockup.tsx

export default function DeliciaAgilMockupUpdated() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [modalOpen, setModalOpen] = useState(null);

  // --- Datos simulados ---
  const eventos = [
    {
      id: 'EVT-001', evento: 'Matrimonio', fecha: '17/11/2025', cliente: 'Carla y Rodrigo', lugar: 'Iglesia Centro',
      personas: 120, hora: '18:00 – 01:00', estado: 'Confirmado',
      servicios: 'Banquete, música en vivo, decoración floral', monto: '$1.800.000', anticipo: '$900.000', saldo: '$900.000',
      observaciones: 'Requiere iluminación exterior y mesa de postres extra'
    }
  ];

  const implementos = [
    { id: 1, nombre: 'Silla de Banquetería', categoria: 'Mobiliario', stock: 250, estado: 'Disponible' },
    { id: 2, nombre: 'Mesa Redonda', categoria: 'Mobiliario', stock: 40, estado: 'Disponible' },
    { id: 3, nombre: 'Mesa Rectangular', categoria: 'Mobiliario', stock: 25, estado: 'Disponible' },
    { id: 4, nombre: 'Vasos de Vidrio', categoria: 'Vajilla', stock: 400, estado: 'Disponible' },
    { id: 5, nombre: 'Platos de Loza', categoria: 'Vajilla', stock: 380, estado: 'Disponible' },
    { id: 6, nombre: 'Cucharas', categoria: 'Cubiertos', stock: 450, estado: 'Disponible' },
    { id: 7, nombre: 'Tenedores', categoria: 'Cubiertos', stock: 450, estado: 'Disponible' },
    { id: 8, nombre: 'Cuchillos', categoria: 'Cubiertos', stock: 450, estado: 'Disponible' },
    { id: 9, nombre: 'Manteles Blancos', categoria: 'Textil', stock: 60, estado: 'Disponible' },
    { id: 10, nombre: 'Servilletas de Tela', categoria: 'Textil', stock: 300, estado: 'Disponible' }
  ];

  const clientes = [
    { id: 1, nombre: 'Juan Pérez', email: 'juan@email.com', telefono: '+56 9 1234 5678', eventos: 5 },
    { id: 2, nombre: 'María García', email: 'maria@email.com', telefono: '+56 9 8765 4321', eventos: 3 },
  ];

  // --- Conversaciones multicanal simuladas (para la pestaña Mensajes) ---
  const [convos, setConvos] = useState([
    {
      id: 'C-001', cliente: 'Juan Pérez', platform: 'whatsapp', platformLabel: 'WhatsApp',
      platformColor: 'bg-green-100 text-green-800',
      lastMessage: 'Hola, ¿tienen torta de chocolate?',
      unread: 1,
      messages: [
        { id: 1, from: 'client', text: 'Hola, ¿tienen torta de chocolate?', time: '09:12', type: 'text' },
        { id: 2, from: 'agent', text: 'Sí, tenemos. ¿Cuántas porciones?', time: '09:13', type: 'text' },
        { id: 3, from: 'client', text: 'Adjunto foto del diseño', time: '09:14', type: 'image', url: '/placeholder/diseño.jpg' },
      ],
    },
    {
      id: 'C-002', cliente: 'María García', platform: 'instagram', platformLabel: 'Instagram',
      platformColor: 'bg-pink-100 text-pink-800', lastMessage: '¿Pueden enviar el pedido hoy?', unread: 0,
      messages: [
        { id: 1, from: 'client', text: '¿Pueden enviar el pedido hoy?', time: '08:05', type: 'text' },
      ],
    },
    {
      id: 'C-003', cliente: 'Soporte Web', platform: 'web', platformLabel: 'WebChat',
      platformColor: 'bg-gray-100 text-gray-800', lastMessage: 'Necesito factura', unread: 2,
      messages: [
        { id: 1, from: 'client', text: 'Necesito factura', time: '10:30', type: 'text' },
        { id: 2, from: 'client', text: 'Adjunto PDF', time: '10:31', type: 'file', url: '/placeholder/factura.pdf' },
      ],
    },
  ]);

  const [activeConvoId, setActiveConvoId] = useState(convos[0].id);
  const [messageText, setMessageText] = useState('');
  const [messageFile, setMessageFile] = useState(null);

  // --- Helpers ---
  const EstadoBadge = ({ estado }) => {
    const estilos = {
      completado: 'bg-green-100 text-green-700',
      pendiente: 'bg-yellow-100 text-yellow-700',
      anulado: 'bg-red-100 text-red-700'
    };
    const iconos = {
      completado: <CheckCircle size={14} />,
      pendiente: <Clock size={14} />,
      anulado: <XCircle size={14} />
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs flex items-center gap-1 w-fit ${estilos[estado]}`}>
        {iconos[estado]} {estado}
      </span>
    );
  };

  const menuItems = [
    { id: 'dashboard', label: 'Inicio', icon: Home },
    { id: 'eventos', label: 'Pedidos', icon: ShoppingCart },
    { id: 'inventario', label: 'Inventario', icon: Package },
    { id: 'clientes', label: 'Clientes', icon: Users },
    { id: 'reportes', label: 'Reportes', icon: FileText },
  ];

  // --- Actions ---
  const sendMessage = () => {
    if (!messageText && !messageFile) return;
    setConvos(prev => prev.map(c => {
      if (c.id !== activeConvoId) return c;
      const newMsg = {
        id: Date.now(), from: 'agent', text: messageText || (messageFile ? messageFile.name : ''), time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
        type: messageFile ? (messageFile.type.startsWith('image/') ? 'image' : messageFile.type === 'application/pdf' ? 'file' : messageFile.type.startsWith('audio/') ? 'audio' : 'file') : 'text',
        url: messageFile ? URL.createObjectURL(messageFile) : undefined,
      };
      return { ...c, messages: [...c.messages, newMsg], lastMessage: newMsg.text, unread: 0 };
    }));
    setMessageText('');
    setMessageFile(null);
  };

  const activeConvo = convos.find(c => c.id === activeConvoId);

  // --- Renderers ---
  const renderDashboard = () => (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Panel de Control</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Pedidos Hoy', value: '12', color: 'bg-blue-500' },
          { label: 'Pendientes', value: '4', color: 'bg-yellow-500' },
          { label: 'Productos', value: '45', color: 'bg-green-500' },
          { label: 'Clientes', value: '128', color: 'bg-purple-500' },
        ].map((stat, i) => (
          <div key={i} className="bg-white rounded-lg p-4 shadow">
            <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center text-white mb-2`}>
              <Package size={20} />
            </div>
            <p className="text-2xl font-bold">{stat.value}</p>
            <p className="text-gray-500 text-sm">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="font-semibold mb-4">Últimos Pedidos</h3>
        <div className="space-y-3">
          {eventos.slice(0, 3).map(p => (
            <div key={p.id} className="flex justify-between items-center p-3 bg-gray-50 rounded">
              <div>
                <p className="font-medium">{p.id}</p>
                <p className="text-sm text-gray-500">{p.cliente}</p>
              </div>
              <EstadoBadge estado={p.estado} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderPedidos = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Gestión de Pedidos</h2>
        <button onClick={() => setModalOpen('nuevoPedido')} className="bg-pink-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-pink-600">
          <Plus size={18} /> Nuevo Pedido
        </button>
      </div>
      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input type="text" placeholder="Buscar pedido..." className="w-full pl-10 pr-4 py-2 border rounded-lg" />
          </div>
          <select className="border rounded-lg px-3 py-2">
            <option>Todos los estados</option>
            <option>Completado</option>
            <option>Pendiente</option>
            <option>Anulado</option>
          </select>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">ID</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Cliente</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Total</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Estado</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Fecha</th>
                <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {eventos.map(p => (
                <tr key={p.id} className="border-t hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{p.id}</td>
                  <td className="px-4 py-3">{p.cliente}</td>
                  <td className="px-4 py-3">{p.total}</td>
                  <td className="px-4 py-3"><EstadoBadge estado={p.estado} /></td>
                  <td className="px-4 py-3 text-gray-500">{p.fecha}</td>
                  <td className="px-4 py-3 flex gap-2">
                    <button className="p-1 text-blue-500 hover:bg-blue-50 rounded"><Edit size={16} /></button>
                    <button className="p-1 text-red-500 hover:bg-red-50 rounded"><XCircle size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  const renderInventario = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Inventario</h2>
        <button onClick={() => setModalOpen('nuevoProducto')} className="bg-pink-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-pink-600">
          <Plus size={18} /> Agregar Producto
        </button>
      </div>
      <div className="bg-white rounded-lg shadow">
        <div className="p-4 border-b flex gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
            <input type="text" placeholder="Buscar producto..." className="w-full pl-10 pr-4 py-2 border rounded-lg" />
          </div>
          <select className="border rounded-lg px-3 py-2">
            <option>Todas las categorías</option>
            <option>Tortas</option>
            <option>Cupcakes</option>
            <option>Galletas</option>
          </select>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
          {implementos.map(p => (
            <div key={p.id} className="border rounded-lg p-4 hover:shadow-md transition">
              <div className="w-full h-32 bg-gradient-to-br from-pink-100 to-pink-200 rounded-lg mb-3 flex items-center justify-center">
                <Package size={40} className="text-pink-400" />
              </div>
              <h4 className="font-semibold">{p.nombre}</h4>
              <p className="text-pink-600 font-bold">{p.precio}</p>
              <p className="text-sm text-gray-500">Stock: {p.stock} | {p.categoria}</p>
              <div className="flex gap-2 mt-3">
                <button className="flex-1 py-1 border border-blue-500 text-blue-500 rounded hover:bg-blue-50 text-sm">Editar</button>
                <button className="flex-1 py-1 border border-red-500 text-red-500 rounded hover:bg-red-50 text-sm">Eliminar</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // --- Clientes: pestañas (Lista / Mensajes) ---
  const [clientesTab, setClientesTab] = useState('lista');

  const renderClientes = () => (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Clientes</h2>
        <div className="flex items-center gap-2">
          <button onClick={() => setModalOpen('nuevoCliente')} className="bg-pink-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-pink-600">
            <Plus size={18} /> Registrar Cliente
          </button>
        </div>
      </div>

      {/* Tabs estilo "arriba del contenido" */}
      <div className="bg-white rounded-lg shadow">
        <div className="border-b p-3 flex items-center gap-3">
          <button className={`px-3 py-2 rounded ${clientesTab === 'lista' ? 'bg-pink-50 text-pink-600' : 'hover:bg-gray-50'}`} onClick={() => setClientesTab('lista')}>Lista de Clientes</button>
          <button className={`px-3 py-2 rounded ${clientesTab === 'mensajes' ? 'bg-pink-50 text-pink-600' : 'hover:bg-gray-50'}`} onClick={() => setClientesTab('mensajes')}>
            <MessageCircle size={16} /> Mensajes
          </button>
        </div>

        <div className="p-4">
          {clientesTab === 'lista' ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Nombre</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Email</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Teléfono</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Pedidos</th>
                    <th className="px-4 py-3 text-left text-sm font-medium text-gray-600">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {clientes.map(c => (
                    <tr key={c.id} className="border-t hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium">{c.nombre}</td>
                      <td className="px-4 py-3 text-gray-500">{c.email}</td>
                      <td className="px-4 py-3">{c.telefono}</td>
                      <td className="px-4 py-3">{c.eventos}</td>
                      <td className="px-4 py-3 flex gap-2">
                        <button className="p-1 text-blue-500 hover:bg-blue-50 rounded"><Edit size={16} /></button>
                        <button className="p-1 text-red-500 hover:bg-red-50 rounded"><Trash2 size={16} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            // --- Mensajes: UI de bandeja y chat ---
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Bandeja de conversaciones */}
              <div className="col-span-1 bg-gray-50 rounded-lg p-3 h-[60vh] overflow-auto">
                <div className="flex items-center gap-2 mb-3">
                  <Search size={16} />
                  <input className="w-full bg-white px-3 py-2 rounded" placeholder="Buscar conversaciones..." />
                </div>
                <div className="space-y-2">
                  {convos.map(c => (
                    <button key={c.id} onClick={() => setActiveConvoId(c.id)} className={`w-full text-left rounded p-2 flex items-center gap-3 hover:bg-white ${activeConvoId === c.id ? 'bg-white shadow' : ''}`}>
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${c.platformColor}`}>
                        {/* Icono por plataforma */}
                        {c.platform === 'whatsapp' && <span className="text-green-700 font-bold">WA</span>}
                        {c.platform === 'instagram' && <span className="text-pink-700 font-bold">IG</span>}
                        {c.platform === 'facebook' && <span className="text-blue-700 font-bold">FB</span>}
                        {c.platform === 'web' && <span className="text-gray-700 font-bold">W</span>}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between"><div className="font-medium">{c.cliente}</div><div className="text-xs text-gray-400">{c.messages[c.messages.length-1]?.time}</div></div>
                        <div className="text-sm text-gray-500 truncate">{c.lastMessage}</div>
                      </div>
                      {c.unread > 0 && <div className="bg-pink-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs">{c.unread}</div>}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chat seleccionado */}
              <div className="col-span-2 bg-white rounded-lg p-4 h-[60vh] flex flex-col">
                <div className="flex items-center justify-between border-b pb-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${activeConvo?.platformColor}`}>
                      {activeConvo?.platform === 'whatsapp' && <span className="text-green-700 font-bold">WA</span>}
                      {activeConvo?.platform === 'instagram' && <span className="text-pink-700 font-bold">IG</span>}
                      {activeConvo?.platform === 'facebook' && <span className="text-blue-700 font-bold">FB</span>}
                      {activeConvo?.platform === 'web' && <span className="text-gray-700 font-bold">W</span>}
                    </div>
                    <div>
                      <div className="font-semibold">{activeConvo?.cliente}</div>
                      <div className="text-xs text-gray-400">{activeConvo?.platformLabel}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="px-3 py-1 border rounded">Marcar completado</button>
                    <button className="px-3 py-1 border rounded">Asignar</button>
                  </div>
                </div>

                <div className="flex-1 overflow-auto space-y-3 pb-3">
                  {activeConvo?.messages.map(m => (
                    <div key={m.id} className={`max-w-[70%] p-3 rounded ${m.from === 'agent' ? 'bg-pink-50 ml-auto text-right' : 'bg-gray-100 mr-auto text-left'}`}>
                      {m.type === 'text' && <div>{m.text}</div>}
                      {m.type === 'image' && (
                        <div className="space-y-2">
                          <div className="text-sm text-gray-500">Imagen adjunta</div>
                          <img src={m.url} alt="adj" className="w-48 h-32 object-cover rounded" />
                        </div>
                      )}
                      {m.type === 'file' && (
                        <div className="flex items-center gap-2">
                          <Paperclip size={16} />
                          <a href={m.url} target="_blank" rel="noreferrer" className="underline text-sm">Descargar archivo</a>
                        </div>
                      )}
                      {m.type === 'audio' && (
                        <audio controls src={m.url} className="w-full" />
                      )}
                      <div className="text-xs text-gray-400 mt-2">{m.time}</div>
                    </div>
                  ))}
                </div>

                {/* Input area con soporte multimedia */}
                <div className="mt-3 border-t pt-3">
                  <div className="flex items-center gap-2">
                    <input value={messageText} onChange={e => setMessageText(e.target.value)} placeholder="Escribe un mensaje..." className="flex-1 border rounded px-3 py-2" />
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="file" accept="image/*,audio/*,application/pdf" onChange={e => setMessageFile(e.target.files[0])} className="hidden" />
                      <ImageIcon size={18} />
                      <span className="text-xs text-gray-500">Adjuntar</span>
                    </label>
                    <button onClick={sendMessage} className="bg-pink-500 text-white px-4 py-2 rounded flex items-center gap-2 hover:bg-pink-600"><MessageCircle size={16} /> Enviar</button>
                  </div>
                  {messageFile && <div className="mt-2 text-sm text-gray-600">Adjunto: {messageFile.name}</div>}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderReportes = () => (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800">Reportes</h2>
      <div className="bg-white rounded-lg shadow p-4">
        <h3 className="font-semibold mb-4 flex items-center gap-2"><Filter size={18} /> Filtros</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Fecha Inicio</label>
            <input type="date" className="w-full border rounded-lg px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Fecha Fin</label>
            <input type="date" className="w-full border rounded-lg px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Tipo de Reporte</label>
            <select className="w-full border rounded-lg px-3 py-2">
              <option>Ventas</option>
              <option>Inventario</option>
              <option>Clientes</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Estado</label>
            <select className="w-full border rounded-lg px-3 py-2">
              <option>Todos</option>
              <option>Completado</option>
              <option>Pendiente</option>
            </select>
          </div>
        </div>
        <div className="flex gap-3 mt-4">
          <button className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600">Generar Reporte</button>
          <button className="border border-gray-300 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50">
            <Download size={18} /> Exportar PDF
          </button>
          <button className="border border-gray-300 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50">
            <Download size={18} /> Exportar CSV
          </button>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard': return renderDashboard();
      case 'eventos': return renderPedidos();
      case 'inventario': return renderInventario();
      case 'clientes': return renderClientes();
      case 'reportes': return renderReportes();
      default: return renderDashboard();
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-white shadow-lg transition-all duration-300 flex flex-col`}>
        <div className="p-4 border-b flex items-center justify-between">
          {sidebarOpen && <h1 className="text-xl font-bold text-pink-600">🧁 Delicia Ágil</h1>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-1 hover:bg-gray-100 rounded">
            <Menu size={20} />
          </button>
        </div>
        <nav className="flex-1 p-2">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-1 transition ${
                currentView === item.id ? 'bg-pink-50 text-pink-600' : 'hover:bg-gray-50 text-gray-700'
              }`}
            >
              <item.icon size={20} />
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        {renderContent()}
      </main>

      {/* Modals (igual que antes) */}
      {modalOpen === 'nuevoPedido' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="font-semibold text-lg">Nuevo Pedido</h3>
              <button onClick={() => setModalOpen(null)} className="text-gray-500 hover:text-gray-700"><X size={20} /></button>
            </div>
            <div className="p-4">(Formulario de pedido)</div>
          </div>
        </div>
      )}

      {modalOpen === 'nuevoProducto' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="font-semibold text-lg">Agregar Producto</h3>
              <button onClick={() => setModalOpen(null)} className="text-gray-500 hover:text-gray-700"><X size={20} /></button>
            </div>
            <div className="p-4">(Formulario de producto)</div>
          </div>
        </div>
      )}

      {modalOpen === 'nuevoCliente' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md mx-4">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="font-semibold text-lg">Registrar Cliente</h3>
              <button onClick={() => setModalOpen(null)} className="text-gray-500 hover:text-gray-700"><X size={20} /></button>
            </div>
            <div className="p-4">(Formulario de cliente)</div>
          </div>
        </div>
      )}
    </div>
  );
}

/*
Notes:
- La pestaña Mensajes está integrada dentro del módulo Clientes (tabs arriba del contenido).
- Soporte multimedia (imágenes, audio, PDF) implementado en el input (acepta image/*, audio/*, application/pdf).
- Para integrar con n8n: añade un webhook que publique conversaciones y reciba mensajes; en el front, deberás conectar la API que exponga tu backend para persistir y recuperar conversaciones. He dejado la estructura de 'convos' y 'messages' para que lo conectes fácilmente.
- Archivo original subido: /mnt/data/delicia-agil-mockup.tsx
*/
