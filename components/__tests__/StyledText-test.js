import { render } from '@testing-library/react-native';
import { MonoText } from '../Monotext';

it('renders mono text', () => {
  const { getByText } = render(<MonoText>Hello</MonoText>);
  expect(getByText('Hello')).toBeTruthy();
});
