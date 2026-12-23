'use strict';
{
  let x = function() {};
  // Trigger OSR.
  for (var i = 0; i < 1000000; i++);
}
