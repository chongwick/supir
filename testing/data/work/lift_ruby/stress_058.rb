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
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __invoke(value, ...)
    value.respond_to?(:call) ? value.call(...) : nil
end
v1 = 0
v3 = ->(*) do
    v26 = nil
    v54 = nil
    return v1
    while (v26 = __js_try(:>, (v54 = 4), 10))
        v55 = (1..v54)
        v64 = v55.each(&v26)
        v22 = 0
        v22 = (v22 + v64 rescue __js_op(:+, v22, v64))
        v28 = 6
        v23 = 0
        v23 = (v23 + 1 rescue __num(v23) + 1)
    end
    v46 = (0 > 3)
    if v46
        return
    end
end
Object.define_method(:f_2) do |*|
    v1 = 5
    v6 = __invoke(6)
    return v6
end
v8 = f_2()
v56 = proc do |v57|
    v71 = [3]
    v59 = (v57 == v71)
    if v59
        next 0
    end
    v52 = 0
    v52 = (v52 + v57)
end
puts(v56)
v77 = nil
v13 = [v1, 2, 3]
v14 = v13.shift()
v79 = (v77 == v14)
if v79
end
