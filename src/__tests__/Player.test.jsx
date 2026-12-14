import { render, screen, act, fireEvent } from "@testing-library/react";
import Player from "../components/Player";
import { workouts } from "../data";
test("temporizador: iniciar, pausar, reiniciar, agotar un paso y finalizar", () => {
  jest.useFakeTimers();
  const onFinish = jest.fn();
  render(<Player workout={workouts[0]} onFinish={onFinish} />);
  expect(screen.getByRole("timer")).toHaveTextContent("01:00");
  fireEvent.click(screen.getByRole("button", { name: "Iniciar temporizador" }));
  act(() => jest.advanceTimersByTime(2000));
  expect(screen.getByRole("timer")).toHaveTextContent("00:58");
  fireEvent.click(screen.getByRole("button", { name: "Pausar" }));
  act(() => jest.advanceTimersByTime(1000));
  expect(screen.getByRole("timer")).toHaveTextContent("00:58");
  fireEvent.click(screen.getByLabelText("Reiniciar paso"));
  expect(screen.getByRole("timer")).toHaveTextContent("01:00");
  fireEvent.click(screen.getByRole("button", { name: "Iniciar temporizador" }));
  act(() => jest.advanceTimersByTime(60000));
  expect(screen.getByRole("timer")).toHaveTextContent("00:00");
  expect(
    screen.getByRole("button", { name: "Iniciar temporizador" }),
  ).toBeDisabled();
  for (let i = 0; i < 3; i++)
    fireEvent.click(
      screen.getByRole("button", { name: "Siguiente ejercicio" }),
    );
  fireEvent.click(
    screen.getByRole("button", { name: "Finalizar entrenamiento" }),
  );
  expect(onFinish).toHaveBeenCalledWith(2);
  jest.useRealTimers();
});

test("suspende el temporizador mientras se confirma la salida y retoma el mismo paso", () => {
  jest.useFakeTimers();
  const onFinish = jest.fn();
  const { rerender } = render(
    <Player workout={workouts[0]} onFinish={onFinish} />,
  );
  fireEvent.click(screen.getByRole("button", { name: "Iniciar temporizador" }));
  act(() => jest.advanceTimersByTime(1000));
  rerender(<Player workout={workouts[0]} onFinish={onFinish} suspended />);
  act(() => jest.advanceTimersByTime(5000));
  expect(screen.getByRole("timer")).toHaveTextContent("00:59");
  rerender(<Player workout={workouts[0]} onFinish={onFinish} />);
  act(() => jest.advanceTimersByTime(1000));
  expect(screen.getByRole("timer")).toHaveTextContent("00:58");
  jest.useRealTimers();
});
