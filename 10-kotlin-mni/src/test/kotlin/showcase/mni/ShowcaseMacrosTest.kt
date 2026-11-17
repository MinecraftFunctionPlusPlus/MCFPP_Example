package showcase.mni

import org.junit.jupiter.api.Assertions.assertEquals
import org.junit.jupiter.api.Test

class ShowcaseMacrosTest {
    @Test
    fun answerIs42() {
        assertEquals(42, ShowcaseMacros.answerValue())
    }
}
