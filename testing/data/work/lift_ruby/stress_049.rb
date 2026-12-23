def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def hot_44(v45 = nil, v46 = nil, *)
    v14 = self
    return v14
end
class Base_1
    def initialize(v10 = nil, *)
        v11 = self
        v12 = (@n = method(:hot_44))
    end
end
class Counter_7 < Base_1
    attr_accessor :n
    STEP = 8
    @@log = nil
    def __fields_7
        @n = 0
    end
    def initialize(*)
        __fields_7()
        super
    end
end
v20 = Counter_7.new(true)
v21 = v20.bump()
puts(v21)
v52 = hot_44(1, 2)
puts(v52)
v24 = nil
v45 = nil
v47 = (v45 + 1 rescue __js_op(:+, v45, 1))
puts(v47)
v39 = (1 < 3)
puts(v39)
puts(v20)
