class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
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
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
def __caught(error)
    SeqThrown === error ? error.value : error
end
v43 = nil
def fact(v17 = (-0.0))
    v19 = nil
    return v19
end
v36 = ->(v38 = nil, *) do
    v35 = (-0.0)
    v35 = (v35 + v38 rescue __js_op(:+, v35, v38))
    v29 = fact(6)
    if __php_true(v29)
        v19 = 1
    else
        v46 = (v43.respond_to?(:call) ? v43.call(Float::EPSILON) : nil)
        v19 = (v46 * "boom" rescue __php_op(:*, v46, "boom"))
    end
    return v38
end
begin
    raise(__thrown("builtin"))
    raise(__thrown("done"))
    return
rescue StandardError, SystemStackError => v6
    v6 = __caught(v6)
    puts(6)
ensure
    v38 = nil
    if __php_true(v38)
        v17 = nil
        puts("done")
        v14 = nil
        v24 = (v17 - v14 rescue __php_op(:-, v17, v14))
        v43 = (v36.respond_to?(:call) ? v36.call(v24) : nil)
    end
    puts("done")
    v14 = nil
end
