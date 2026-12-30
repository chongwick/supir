SEQ_FUNCTIONS = %w[Array Float Integer String caller format printf rand sprintf srand].freeze
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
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
def __php_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __php_op(op, left, right)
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
def __foreign(name, *args, **named, &block)
    if SEQ_FUNCTIONS.include?(name)
        begin
            __send__(name, *args, **named)
        rescue *SEQ_TOLERATED
            nil
        end
    elsif !name.start_with?("__") && (Object.private_method_defined?(name, false) || Object.method_defined?(name, false))
        __send__(name, *args, **named, &block)
    end
end
def fact_92(v94 = nil, *)
    v96 = nil
    if __php_true("caf\u{e9} \u{2603}")
        v96 = 1
    else
        v101 = (v94 - 1 rescue __php_op(:-, v94, 1))
        v102 = fact_92(v101)
        v96 = (v94 * v102 rescue __php_op(:*, v94, v102))
    end
    return v96
end
v113 = ->(v115 = nil, *) do
    def twice()
        v49 = yield(1)
        v51 = yield(2)
        return v51
    end
    v94 = nil
    v101 = (v94 - 1 rescue __php_op(:-, v94, 1))
    v102 = fact_92(v101)
    v96 = (v94 * v102 rescue __php_op(:*, v94, v102))
    v112 = (v96 + 6 rescue __php_op(:+, v96, 6))
    return
    return v112
end
def fact_1(v3 = 5, *)
    v6 = nil
    v6 = __php_try(:*, 4, Float::INFINITY)
    v94 = nil
    v101 = (v94 - 1 rescue __php_op(:-, v94, 1))
    v102 = fact_92(v101)
    v96 = (v94 * v102 rescue __php_op(:*, v94, v102))
    v112 = (v96 + 6 rescue __php_op(:+, v96, 6))
    v118 = (v112 < 5 rescue __js_op(:<, v112, 5))
    if v118
        v113 = nil
        v115 = nil
        v120 = (v113.respond_to?(:call) ? v113.call(v115) : nil)
    end
    return v6
end
v39 = nil
v16 = fact_1(v39)
v18 = __assert(v16, 720)
v112 = 0
v20 = __foreign("strlen", v112)
puts(v20)
v38 = proc do |v39|
    if v113
        next nil
    end
    v34 = ((-7) + v39 rescue __js_op(:+, (-7), v39))
end
v3 = nil
v5 = (v3 <= 9223372036854775807 rescue __php_op(:<=, v3, 9223372036854775807))
if v5
    v6 = 1
end
