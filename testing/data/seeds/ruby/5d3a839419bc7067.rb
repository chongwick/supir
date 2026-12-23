sym_8 = 1_000.times.map { |i| i.to_s.to_sym }
strings_1k = 1_000.times.map { |i| -i.to_s.freeze }
strings_100k = 100_000.times.map { |i| -i.to_s.freeze }
sym_8.to_h { |k| [k, true] }
