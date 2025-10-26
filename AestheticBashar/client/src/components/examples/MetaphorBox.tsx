import MetaphorBox from '../MetaphorBox';

export default function MetaphorBoxExample() {
  return (
    <div className="p-8 max-w-4xl">
      <MetaphorBox>
        <p>
          Let's say you have many light bulbs - each of a different color. By themselves, each light bulb can not light up - until it is screwed into a socket. The socket provides the energy to "activate" the colored light bulb.
        </p>
        <p>
          Without the socket, the colored light bulbs can do nothing.
        </p>
      </MetaphorBox>
    </div>
  );
}
