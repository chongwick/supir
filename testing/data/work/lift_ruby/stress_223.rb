def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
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
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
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
class Base_53
    def initialize(*)
    end
    def self.hello(*)
        return "hi"
    end
end
class Counter_59 < Base_53
    attr_accessor :n
    STEP = 8
    @@log = nil
    def __fields_59
        @n = 0
    end
    def initialize(*)
        __fields_59()
        super
    end
    def bump(*)
        v66 = self
        v68 = (@n = (@n + 2 rescue __php_op(:+, @n, 2)))
        v69 = @n
        return v69
    end
end
v1 = 0
v10 = 0
v15 = 0
puts(v10, v15)
v2 = 0
while (v2 < 10 rescue __js_op(:<, v2, 10))
    v34 = (1..4)
    v43 = v34.each() do |v36|
        v38 = (v36 == 2)
        if v38
            next 0
            break
        end
        v31 = 0
        v31 = (v31 | v36)
    end
    v1 = (v1.to_s + v43.to_s)
    v7 = v1
    v2 = (v2 + 1 rescue __num(v2) + 1)
end
while __js_true(v7)
    v17 = 4
    v17 = (v17 + 1 rescue __num(v17) + 1)
    while __js_true(v1)
        v20 = (v15 == 2)
        if v20
            v46 = ->(*) do
                v44 = (-9223372036854775808)
                return v44
            end
            nxt_11 = true
            break
        else
            Object.define_method(:f_45) do |*|
                v44 = 5
                return
                v49 = v46.call()
                return v49
            end
        end
        v15 += 1
    end
    if nxt_11
        nxt_11 = false
        next
    end
    v25 = (v10 > nil rescue __js_op(:>, v10, nil))
    if v25
        break
    end
    v29 = v10
    v10 = (v10 + 1 rescue __num(v10) + 1)
end
puts(3, v7)
