interface ClickHandlerProps {
  element: Element;
  function: (parameters: any) => void;
}

// O WeakMap precisa estar fora da função para manter o estado entre chamadas
const clickHandlers = new WeakMap<Element, EventListener>();

export function clickHandler(props: ClickHandlerProps) {
  // Remove o handler antigo se houver
  const oldHandler = clickHandlers.get(props.element);
  if (oldHandler) {
    props.element.removeEventListener('click', oldHandler);
  }

  // Cria um novo handler com referência
  const handler = (e: Event) => {
    e.preventDefault();
    props.function(e); // Executa a função passada
  };

  clickHandlers.set(props.element, handler);
  props.element.addEventListener('click', handler);
}
