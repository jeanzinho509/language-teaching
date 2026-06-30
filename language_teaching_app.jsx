import React, { useState } from 'react';
import { ChevronDown, X, Plus, Trash2, Edit2, DollarSign, Users, Calendar, Clock } from 'lucide-react';

export default function LanguageTeachingApp() {
  const languages = ['Crioulo Haitiano', 'Francês', 'Inglês', 'Espanhol', 'Português', 'Italiano'];
  const weekDays = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
  
  const [classes, setClasses] = useState([
    {
      id: 1,
      language: 'Inglês',
      name: 'Turma A - Iniciante',
      schedule: [
        { day: 'Segunda', startTime: '14:00', endTime: '15:30' },
        { day: 'Quarta', startTime: '14:00', endTime: '15:30' }
      ],
      students: [
        { id: 1, name: 'João Silva', email: 'joao@email.com', package: 'Pacote Mensal', status: 'Ativo' }
      ],
      pricing: { type: 'Aula avulsa', price: 80, trial: true },
      color: '#3B82F6'
    }
  ]);

  const [selectedClass, setSelectedClass] = useState(1);
  const [showNewClassForm, setShowNewClassForm] = useState(false);
  const [showScheduleForm, setShowScheduleForm] = useState(false);
  const [showStudentForm, setShowStudentForm] = useState(false);
  const [showPricingForm, setShowPricingForm] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const [formData, setFormData] = useState({
    className: '',
    language: languages[0],
    studentName: '',
    studentEmail: '',
    studentPackage: 'Pacote Mensal',
    day: weekDays[0],
    startTime: '14:00',
    endTime: '15:30',
    pricingType: 'Aula avulsa',
    price: '',
    trialAvailable: false
  });

  const currentClass = classes.find(c => c.id === selectedClass);

  const addNewClass = () => {
    if (!formData.className || !formData.language) return;
    
    const newClass = {
      id: Math.max(...classes.map(c => c.id), 0) + 1,
      language: formData.language,
      name: formData.className,
      schedule: [],
      students: [],
      pricing: { type: 'Aula avulsa', price: 80, trial: false },
      color: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'][classes.length % 6]
    };
    
    setClasses([...classes, newClass]);
    setSelectedClass(newClass.id);
    setFormData({ ...formData, className: '', language: languages[0] });
    setShowNewClassForm(false);
  };

  const addSchedule = () => {
    if (!formData.day || !formData.startTime || !formData.endTime) return;
    
    setClasses(classes.map(c => {
      if (c.id === selectedClass) {
        return {
          ...c,
          schedule: [...c.schedule, { day: formData.day, startTime: formData.startTime, endTime: formData.endTime }]
        };
      }
      return c;
    }));
    
    setShowScheduleForm(false);
  };

  const removeSchedule = (index) => {
    setClasses(classes.map(c => {
      if (c.id === selectedClass) {
        return {
          ...c,
          schedule: c.schedule.filter((_, i) => i !== index)
        };
      }
      return c;
    }));
  };

  const addStudent = () => {
    if (!formData.studentName || !formData.studentEmail) return;
    
    setClasses(classes.map(c => {
      if (c.id === selectedClass) {
        return {
          ...c,
          students: [...c.students, {
            id: Math.max(...(c.students.map(s => s.id) || [0]), 0) + 1,
            name: formData.studentName,
            email: formData.studentEmail,
            package: formData.studentPackage,
            status: 'Ativo'
          }]
        };
      }
      return c;
    }));
    
    setFormData({ ...formData, studentName: '', studentEmail: '', studentPackage: 'Pacote Mensal' });
    setShowStudentForm(false);
  };

  const removeStudent = (studentId) => {
    setClasses(classes.map(c => {
      if (c.id === selectedClass) {
        return {
          ...c,
          students: c.students.filter(s => s.id !== studentId)
        };
      }
      return c;
    }));
  };

  const updatePricing = () => {
    if (!formData.price) return;
    
    setClasses(classes.map(c => {
      if (c.id === selectedClass) {
        return {
          ...c,
          pricing: {
            type: formData.pricingType,
            price: parseFloat(formData.price),
            trial: formData.trialAvailable
          }
        };
      }
      return c;
    }));
    
    setShowPricingForm(false);
  };

  const deleteClass = (id) => {
    if (classes.length === 1) {
      alert('Você precisa ter pelo menos uma turma');
      return;
    }
    setClasses(classes.filter(c => c.id !== id));
    if (selectedClass === id) {
      setSelectedClass(classes[0].id);
    }
  };

  return (
    <div style={{ backgroundColor: '#f9fafb', minHeight: '100vh', padding: '1.5rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '600', color: '#111827', margin: '0 0 0.5rem 0' }}>
            Gerenciador de Aulas
          </h1>
          <p style={{ fontSize: '14px', color: '#6B7280', margin: '0' }}>
            Organize suas turmas, alunos, horários e preços
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '1.5rem' }}>
          {/* Sidebar - Classes */}
          <div style={{ backgroundColor: 'white', borderRadius: '8px', border: '0.5px solid #E5E7EB', padding: '1rem', height: 'fit-content' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '600', color: '#374151', margin: '0' }}>Turmas</h3>
              <button
                onClick={() => setShowNewClassForm(true)}
                style={{
                  background: '#3B82F6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  width: '24px',
                  height: '24px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '16px'
                }}
              >
                +
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {classes.map(c => (
                <div
                  key={c.id}
                  onClick={() => setSelectedClass(c.id)}
                  style={{
                    padding: '0.75rem',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    backgroundColor: selectedClass === c.id ? '#EFF6FF' : 'transparent',
                    border: selectedClass === c.id ? `1px solid ${c.color}` : '1px solid transparent',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: c.color }} />
                    <span style={{ fontSize: '13px', fontWeight: '500', color: '#111827' }}>{c.language}</span>
                  </div>
                  <p style={{ fontSize: '12px', color: '#6B7280', margin: '0' }}>{c.name}</p>
                  <div style={{ fontSize: '11px', color: '#9CA3AF', marginTop: '0.25rem' }}>
                    👥 {c.students.length} | 📅 {c.schedule.length}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Main Content */}
          {currentClass && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* Class Header */}
              <div style={{ backgroundColor: 'white', borderRadius: '8px', border: '0.5px solid #E5E7EB', padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                      <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: currentClass.color }} />
                      <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', margin: '0' }}>
                        {currentClass.name}
                      </h2>
                    </div>
                    <p style={{ fontSize: '13px', color: '#6B7280', margin: '0' }}>
                      Idioma: {currentClass.language}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteClass(currentClass.id)}
                    style={{
                      background: '#FEE2E2',
                      color: '#DC2626',
                      border: '0.5px solid #FECACA',
                      borderRadius: '4px',
                      padding: '0.5rem 0.75rem',
                      cursor: 'pointer',
                      fontSize: '12px',
                      fontWeight: '500'
                    }}
                  >
                    Deletar turma
                  </button>
                </div>
              </div>

              {/* Tabs */}
              <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid #E5E7EB', backgroundColor: 'white', borderRadius: '8px 8px 0 0', padding: '0 1.5rem' }}>
                {['overview', 'horarios', 'alunos', 'precos'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{
                      padding: '1rem 0',
                      fontSize: '14px',
                      fontWeight: activeTab === tab ? '600' : '500',
                      color: activeTab === tab ? '#3B82F6' : '#6B7280',
                      border: 'none',
                      background: 'none',
                      cursor: 'pointer',
                      borderBottom: activeTab === tab ? `2px solid #3B82F6` : 'none',
                      marginBottom: '-1px'
                    }}
                  >
                    {tab === 'overview' && 'Visão geral'}
                    {tab === 'horarios' && 'Horários'}
                    {tab === 'alunos' && 'Alunos'}
                    {tab === 'precos' && 'Preços'}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div style={{ backgroundColor: 'white', borderRadius: '0 8px 8px 8px', border: '0.5px solid #E5E7EB', padding: '1.5rem' }}>
                {activeTab === 'overview' && (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
                    <div style={{ backgroundColor: '#F3F4F6', borderRadius: '8px', padding: '1rem' }}>
                      <p style={{ fontSize: '12px', color: '#6B7280', margin: '0 0 0.5rem 0' }}>Alunos</p>
                      <p style={{ fontSize: '24px', fontWeight: '600', color: '#111827', margin: '0' }}>
                        {currentClass.students.length}
                      </p>
                    </div>
                    <div style={{ backgroundColor: '#F3F4F6', borderRadius: '8px', padding: '1rem' }}>
                      <p style={{ fontSize: '12px', color: '#6B7280', margin: '0 0 0.5rem 0' }}>Aulas/Semana</p>
                      <p style={{ fontSize: '24px', fontWeight: '600', color: '#111827', margin: '0' }}>
                        {currentClass.schedule.length}
                      </p>
                    </div>
                    <div style={{ backgroundColor: '#F3F4F6', borderRadius: '8px', padding: '1rem' }}>
                      <p style={{ fontSize: '12px', color: '#6B7280', margin: '0 0 0.5rem 0' }}>Preço/aula</p>
                      <p style={{ fontSize: '24px', fontWeight: '600', color: '#111827', margin: '0' }}>
                        R$ {currentClass.pricing.price}
                      </p>
                    </div>
                  </div>
                )}

                {activeTab === 'horarios' && (
                  <div>
                    <div style={{ marginBottom: '1rem' }}>
                      <button
                        onClick={() => setShowScheduleForm(true)}
                        style={{
                          background: '#3B82F6',
                          color: 'white',
                          border: 'none',
                          borderRadius: '6px',
                          padding: '0.5rem 1rem',
                          cursor: 'pointer',
                          fontSize: '14px',
                          fontWeight: '500'
                        }}
                      >
                        + Adicionar Horário
                      </button>
                    </div>

                    {currentClass.schedule.length === 0 ? (
                      <p style={{ color: '#9CA3AF', fontSize: '14px', textAlign: 'center', padding: '2rem' }}>
                        Nenhum horário definido. Adicione um para começar.
                      </p>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {currentClass.schedule.map((schedule, idx) => (
                          <div
                            key={idx}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              padding: '1rem',
                              backgroundColor: '#F9FAFB',
                              borderRadius: '6px',
                              border: '0.5px solid #E5E7EB'
                            }}
                          >
                            <div>
                              <p style={{ fontWeight: '500', color: '#111827', margin: '0 0 0.25rem 0', fontSize: '14px' }}>
                                {schedule.day}
                              </p>
                              <p style={{ color: '#6B7280', margin: '0', fontSize: '13px' }}>
                                {schedule.startTime} - {schedule.endTime}
                              </p>
                            </div>
                            <button
                              onClick={() => removeSchedule(idx)}
                              style={{
                                background: 'none',
                                border: 'none',
                                color: '#EF4444',
                                cursor: 'pointer',
                                fontSize: '18px'
                              }}
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {showScheduleForm && (
                      <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: '#F3F4F6', borderRadius: '6px' }}>
                        <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>
                          Novo horário
                        </h4>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                          <div>
                            <label style={{ fontSize: '12px', fontWeight: '500', color: '#6B7280', display: 'block', marginBottom: '0.5rem' }}>
                              Dia
                            </label>
                            <select
                              value={formData.day}
                              onChange={(e) => setFormData({ ...formData, day: e.target.value })}
                              style={{
                                width: '100%',
                                padding: '0.5rem',
                                borderRadius: '4px',
                                border: '0.5px solid #D1D5DB',
                                fontSize: '13px'
                              }}
                            >
                              {weekDays.map(day => (
                                <option key={day} value={day}>{day}</option>
                              ))}
                            </select>
                          </div>
                          <div></div>
                          <div>
                            <label style={{ fontSize: '12px', fontWeight: '500', color: '#6B7280', display: 'block', marginBottom: '0.5rem' }}>
                              Início
                            </label>
                            <input
                              type="time"
                              value={formData.startTime}
                              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                              style={{
                                width: '100%',
                                padding: '0.5rem',
                                borderRadius: '4px',
                                border: '0.5px solid #D1D5DB',
                                fontSize: '13px'
                              }}
                            />
                          </div>
                          <div>
                            <label style={{ fontSize: '12px', fontWeight: '500', color: '#6B7280', display: 'block', marginBottom: '0.5rem' }}>
                              Fim
                            </label>
                            <input
                              type="time"
                              value={formData.endTime}
                              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                              style={{
                                width: '100%',
                                padding: '0.5rem',
                                borderRadius: '4px',
                                border: '0.5px solid #D1D5DB',
                                fontSize: '13px'
                              }}
                            />
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                          <button
                            onClick={addSchedule}
                            style={{
                              background: '#3B82F6',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              padding: '0.5rem 1rem',
                              cursor: 'pointer',
                              fontSize: '13px',
                              fontWeight: '500'
                            }}
                          >
                            Salvar
                          </button>
                          <button
                            onClick={() => setShowScheduleForm(false)}
                            style={{
                              background: '#E5E7EB',
                              color: '#374151',
                              border: 'none',
                              borderRadius: '4px',
                              padding: '0.5rem 1rem',
                              cursor: 'pointer',
                              fontSize: '13px'
                            }}
                          >
                            Cancelar
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'alunos' && (
                  <div>
                    <div style={{ marginBottom: '1rem' }}>
                      <button
                        onClick={() => setShowStudentForm(true)}
                        style={{
                          background: '#3B82F6',
                          color: 'white',
                          border: 'none',
                          borderRadius: '6px',
                          padding: '0.5rem 1rem',
                          cursor: 'pointer',
                          fontSize: '14px',
                          fontWeight: '500'
                        }}
                      >
                        + Adicionar Aluno
                      </button>
                    </div>

                    {currentClass.students.length === 0 ? (
                      <p style={{ color: '#9CA3AF', fontSize: '14px', textAlign: 'center', padding: '2rem' }}>
                        Nenhum aluno. Adicione um para começar.
                      </p>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {currentClass.students.map(student => (
                          <div
                            key={student.id}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              padding: '1rem',
                              backgroundColor: '#F9FAFB',
                              borderRadius: '6px',
                              border: '0.5px solid #E5E7EB'
                            }}
                          >
                            <div>
                              <p style={{ fontWeight: '500', color: '#111827', margin: '0 0 0.25rem 0', fontSize: '14px' }}>
                                {student.name}
                              </p>
                              <p style={{ color: '#6B7280', margin: '0 0 0.25rem 0', fontSize: '12px' }}>
                                {student.email}
                              </p>
                              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                                <span style={{ fontSize: '11px', backgroundColor: '#DBEAFE', color: '#1E40AF', padding: '0.25rem 0.5rem', borderRadius: '3px' }}>
                                  {student.package}
                                </span>
                                <span style={{ fontSize: '11px', backgroundColor: '#DCFCE7', color: '#15803D', padding: '0.25rem 0.5rem', borderRadius: '3px' }}>
                                  {student.status}
                                </span>
                              </div>
                            </div>
                            <button
                              onClick={() => removeStudent(student.id)}
                              style={{
                                background: 'none',
                                border: 'none',
                                color: '#EF4444',
                                cursor: 'pointer',
                                fontSize: '18px'
                              }}
                            >
                              ×
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {showStudentForm && (
                      <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: '#F3F4F6', borderRadius: '6px' }}>
                        <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>
                          Novo aluno
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                          <div>
                            <label style={{ fontSize: '12px', fontWeight: '500', color: '#6B7280', display: 'block', marginBottom: '0.5rem' }}>
                              Nome
                            </label>
                            <input
                              type="text"
                              value={formData.studentName}
                              onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                              placeholder="Nome do aluno"
                              style={{
                                width: '100%',
                                padding: '0.5rem',
                                borderRadius: '4px',
                                border: '0.5px solid #D1D5DB',
                                fontSize: '13px',
                                boxSizing: 'border-box'
                              }}
                            />
                          </div>
                          <div>
                            <label style={{ fontSize: '12px', fontWeight: '500', color: '#6B7280', display: 'block', marginBottom: '0.5rem' }}>
                              Email
                            </label>
                            <input
                              type="email"
                              value={formData.studentEmail}
                              onChange={(e) => setFormData({ ...formData, studentEmail: e.target.value })}
                              placeholder="email@example.com"
                              style={{
                                width: '100%',
                                padding: '0.5rem',
                                borderRadius: '4px',
                                border: '0.5px solid #D1D5DB',
                                fontSize: '13px',
                                boxSizing: 'border-box'
                              }}
                            />
                          </div>
                          <div>
                            <label style={{ fontSize: '12px', fontWeight: '500', color: '#6B7280', display: 'block', marginBottom: '0.5rem' }}>
                              Pacote
                            </label>
                            <select
                              value={formData.studentPackage}
                              onChange={(e) => setFormData({ ...formData, studentPackage: e.target.value })}
                              style={{
                                width: '100%',
                                padding: '0.5rem',
                                borderRadius: '4px',
                                border: '0.5px solid #D1D5DB',
                                fontSize: '13px'
                              }}
                            >
                              <option>Aula avulsa</option>
                              <option>Pacote Mensal</option>
                              <option>Pacote Trimestral</option>
                              <option>Pacote Anual</option>
                            </select>
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                          <button
                            onClick={addStudent}
                            style={{
                              background: '#3B82F6',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              padding: '0.5rem 1rem',
                              cursor: 'pointer',
                              fontSize: '13px',
                              fontWeight: '500'
                            }}
                          >
                            Salvar
                          </button>
                          <button
                            onClick={() => setShowStudentForm(false)}
                            style={{
                              background: '#E5E7EB',
                              color: '#374151',
                              border: 'none',
                              borderRadius: '4px',
                              padding: '0.5rem 1rem',
                              cursor: 'pointer',
                              fontSize: '13px'
                            }}
                          >
                            Cancelar
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'precos' && (
                  <div>
                    <div style={{ marginBottom: '1rem' }}>
                      <button
                        onClick={() => setShowPricingForm(true)}
                        style={{
                          background: '#3B82F6',
                          color: 'white',
                          border: 'none',
                          borderRadius: '6px',
                          padding: '0.5rem 1rem',
                          cursor: 'pointer',
                          fontSize: '14px',
                          fontWeight: '500'
                        }}
                      >
                        Editar Preços
                      </button>
                    </div>

                    <div style={{ padding: '1rem', backgroundColor: '#F9FAFB', borderRadius: '6px', border: '0.5px solid #E5E7EB' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                        <div>
                          <p style={{ fontSize: '13px', color: '#6B7280', margin: '0 0 0.5rem 0' }}>Tipo de aula</p>
                          <p style={{ fontSize: '16px', fontWeight: '600', color: '#111827', margin: '0' }}>
                            {currentClass.pricing.type}
                          </p>
                        </div>
                        <div>
                          <p style={{ fontSize: '13px', color: '#6B7280', margin: '0 0 0.5rem 0' }}>Preço</p>
                          <p style={{ fontSize: '16px', fontWeight: '600', color: '#111827', margin: '0' }}>
                            R$ {currentClass.pricing.price}
                          </p>
                        </div>
                      </div>
                      {currentClass.pricing.trial && (
                        <div style={{ fontSize: '12px', color: '#059669', backgroundColor: '#DCFCE7', padding: '0.5rem', borderRadius: '4px', border: '0.5px solid #BBF7D0' }}>
                          ✓ Aula experimental disponível
                        </div>
                      )}
                    </div>

                    {showPricingForm && (
                      <div style={{ marginTop: '1.5rem', padding: '1rem', backgroundColor: '#F3F4F6', borderRadius: '6px' }}>
                        <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '1rem', color: '#111827' }}>
                          Configurar preços
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                          <div>
                            <label style={{ fontSize: '12px', fontWeight: '500', color: '#6B7280', display: 'block', marginBottom: '0.5rem' }}>
                              Tipo de aula
                            </label>
                            <select
                              value={formData.pricingType}
                              onChange={(e) => setFormData({ ...formData, pricingType: e.target.value })}
                              style={{
                                width: '100%',
                                padding: '0.5rem',
                                borderRadius: '4px',
                                border: '0.5px solid #D1D5DB',
                                fontSize: '13px'
                              }}
                            >
                              <option>Aula avulsa</option>
                              <option>Pacote Mensal</option>
                              <option>Pacote Trimestral</option>
                              <option>Pacote Anual</option>
                            </select>
                          </div>
                          <div>
                            <label style={{ fontSize: '12px', fontWeight: '500', color: '#6B7280', display: 'block', marginBottom: '0.5rem' }}>
                              Preço (R$)
                            </label>
                            <input
                              type="number"
                              value={formData.price}
                              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                              placeholder="80"
                              style={{
                                width: '100%',
                                padding: '0.5rem',
                                borderRadius: '4px',
                                border: '0.5px solid #D1D5DB',
                                fontSize: '13px',
                                boxSizing: 'border-box'
                              }}
                            />
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <input
                              type="checkbox"
                              checked={formData.trialAvailable}
                              onChange={(e) => setFormData({ ...formData, trialAvailable: e.target.checked })}
                              id="trial"
                              style={{ cursor: 'pointer' }}
                            />
                            <label htmlFor="trial" style={{ fontSize: '13px', color: '#374151', cursor: 'pointer' }}>
                              Oferecer aula experimental
                            </label>
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                          <button
                            onClick={updatePricing}
                            style={{
                              background: '#3B82F6',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              padding: '0.5rem 1rem',
                              cursor: 'pointer',
                              fontSize: '13px',
                              fontWeight: '500'
                            }}
                          >
                            Salvar
                          </button>
                          <button
                            onClick={() => setShowPricingForm(false)}
                            style={{
                              background: '#E5E7EB',
                              color: '#374151',
                              border: 'none',
                              borderRadius: '4px',
                              padding: '0.5rem 1rem',
                              cursor: 'pointer',
                              fontSize: '13px'
                            }}
                          >
                            Cancelar
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* New Class Modal */}
        {showNewClassForm && (
          <div style={{
            position: 'fixed',
            top: '0',
            left: '0',
            right: '0',
            bottom: '0',
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: '1000'
          }}>
            <div style={{
              backgroundColor: 'white',
              borderRadius: '8px',
              padding: '2rem',
              maxWidth: '400px',
              width: '90%'
            }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '1.5rem', color: '#111827' }}>
                Nova turma
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: '500', color: '#6B7280', display: 'block', marginBottom: '0.5rem' }}>
                    Nome da turma
                  </label>
                  <input
                    type="text"
                    value={formData.className}
                    onChange={(e) => setFormData({ ...formData, className: e.target.value })}
                    placeholder="Ex: Turma A - Iniciante"
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '4px',
                      border: '0.5px solid #D1D5DB',
                      fontSize: '13px',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: '500', color: '#6B7280', display: 'block', marginBottom: '0.5rem' }}>
                    Idioma
                  </label>
                  <select
                    value={formData.language}
                    onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '4px',
                      border: '0.5px solid #D1D5DB',
                      fontSize: '13px'
                    }}
                  >
                    {languages.map(lang => (
                      <option key={lang} value={lang}>{lang}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button
                  onClick={addNewClass}
                  style={{
                    flex: '1',
                    background: '#3B82F6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '0.75rem',
                    cursor: 'pointer',
                    fontSize: '14px',
                    fontWeight: '500'
                  }}
                >
                  Criar turma
                </button>
                <button
                  onClick={() => setShowNewClassForm(false)}
                  style={{
                    flex: '1',
                    background: '#E5E7EB',
                    color: '#374151',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '0.75rem',
                    cursor: 'pointer',
                    fontSize: '14px'
                  }}
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
