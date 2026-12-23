port = Ractor::Port.new
echo_ractor = Ractor.new port do |port|
  loop do
    v = Ractor.receive
    port << v
  end
end

class C; end
module M; end
S = Struct.new(:a, :b, :c, :d)

shareable_objects = [
  true,
  false,
  nil,
  1,
  1.1,    # Float
  1+2r,   # Rational
  3+4i,   # Complex
  2**128, # Bignum
  :sym,   # Symbol
  'xyzzy'.to_sym, # dynamic symbol
  'frozen'.freeze, # frozen String
  /regexp/, # regexp literal
  /reg{true}exp/.freeze, # frozen dregexp
  [1, 2].freeze,   # frozen Array which only refers to shareable
  {a: 1}.freeze,   # frozen Hash which only refers to shareable
  [{a: 1}.freeze, 'str'.freeze].freeze, # nested frozen container
  S.new(1, 2).freeze, # frozen Struct
  S.new(1, 2, 3, 4).freeze, # frozen Struct
  (1..2), # Range on Struct
  (1..),  # Range on Struct
  (..1),  # Range on Struct
  C, # class
  M, # module
  Ractor.current, # Ractor
]

unshareable_objects = [
  'mutable str'.dup,
  [:array],
  {hash: true},
  S.new(1, 2),
  S.new(1, 2, 3, 4),
  S.new("a", 2).freeze, # frozen, but refers to an unshareable object
]

results = []

shareable_objects.map{|o|
  echo_ractor << o
  o2 = port.receive
  results << "#{o} is copied" unless o.object_id == o2.object_id
}

unshareable_objects.map{|o|
  echo_ractor << o
  o2 = port.receive
  results << "#{o.inspect} is not copied" if o.object_id == o2.object_id
}

if results.empty?
  :ok
else
  results.inspect
end
