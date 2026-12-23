sym_8 = 1_000.times.map { |i| i.to_s.to_sym }
strings_1k = 1_000.times.map { |i| -i.to_s.freeze }
strings_100k = 100_000.times.map { |i| -i.to_s.freeze }
h = Hash.new(capacity: strings_100k.size)
strings_100k.each do |x|
  h[x] = true
end
